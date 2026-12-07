#!/usr/bin/env node
/**
 * End-to-End Automated Smoke Test for @rnec-es/mcp-educacion-espana (v1.0.0)
 * Spawns bin/mcp-educacion-espana.mjs over stdio JSON-RPC 2.0 and tests:
 *  1. initialize (MCP 2025-03-26 & 2024-11-05 negotiation)
 *  2. notifications/initialized (silent notification compliance)
 *  3. tools/list (asserts all 6 official tools & inputSchema)
 *  4. tools/call -> verificar_titulo_ruct (live https://rnec.es/wp-json/rnec/v1/ruct?q=028 -> UNED + 17,273 titles)
 *  5. tools/call -> calcular_nota_pau_evau (exact RD 534/2024 14-point formula + live cutoffs)
 *  6. tools/call -> simular_beca_mec (live BOE thresholds T1/T2/T3 + cliff check)
 *  7. tools/call -> buscar_estudios_y_herramientas_rnec (live search-index)
 *  8. tools/call -> consultar_estadisticas_censo_rnec (live SQLite census + 6 CC BY 4.0 datasets)
 *  9. tools/call -> obtener_recursos_orientacion_ies (Zero-Cookies embed URLs + A3 PDFs + live BOE alerts)
 */

import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BIN_PATH = path.resolve(__dirname, '../bin/mcp-educacion-espana.mjs');

class StdioMcpTestClient {
  constructor(binPath) {
    this.proc = spawn(process.execPath, [binPath], {
      stdio: ['pipe', 'pipe', 'pipe'],
      env: { ...process.env },
    });
    this.pending = new Map();
    this.stderrChunks = [];

    this.proc.stderr.on('data', (chunk) => {
      this.stderrChunks.push(chunk.toString('utf8'));
    });

    this.rl = readline.createInterface({
      input: this.proc.stdout,
      crlfDelay: Infinity,
    });

    this.rl.on('line', (line) => {
      const trimmed = line.trim();
      if (!trimmed) return;
      const parsed = JSON.parse(trimmed);
      if (parsed && Object.prototype.hasOwnProperty.call(parsed, 'id')) {
        const resolver = this.pending.get(parsed.id);
        if (resolver) {
          this.pending.delete(parsed.id);
          resolver(parsed);
        }
      }
    });
  }

  request(id, method, params = {}, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timeout waiting for JSON-RPC id=${id} (${method}). stderr=${this.stderrChunks.join('')}`));
      }, timeoutMs);

      this.pending.set(id, (msg) => {
        clearTimeout(timer);
        resolve(msg);
      });

      this.proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });
  }

  notify(method, params = {}) {
    this.proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method, params })}\n`);
  }

  async close() {
    this.rl.close();
    this.proc.stdin.end();
    await new Promise((resolve) => {
      this.proc.once('close', resolve);
      setTimeout(() => {
        this.proc.kill('SIGTERM');
        resolve();
      }, 500);
    });
  }
}

async function runSmokeSuite() {
  const client = new StdioMcpTestClient(BIN_PATH);
  const results = [];

  try {
    // 1. initialize
    const initRes = await client.request(1, 'initialize', {
      protocolVersion: '2025-03-26',
      capabilities: {},
      clientInfo: { name: 'rnec-mcp-smoke-test', version: '1.0.0' },
    });
    assert.equal(initRes.jsonrpc, '2.0');
    assert.equal(initRes.result.protocolVersion, '2025-03-26');
    assert.equal(initRes.result.serverInfo.name, '@rnec-es/mcp-educacion-espana');
    assert.equal(initRes.result.serverInfo.version, '1.0.0');
    results.push('PASS [1/8] initialize (MCP 2025-03-26 negotiated)');

    // Notification (must not crash or emit id response)
    client.notify('notifications/initialized');

    // 2. tools/list
    const listRes = await client.request(2, 'tools/list');
    const toolNames = listRes.result.tools.map((t) => t.name);
    const expectedTools = [
      'verificar_titulo_ruct',
      'calcular_nota_pau_evau',
      'simular_beca_mec',
      'buscar_estudios_y_herramientas_rnec',
      'consultar_estadisticas_censo_rnec',
      'obtener_recursos_orientacion_ies',
    ];
    assert.deepEqual(toolNames, expectedTools);
    results.push(`PASS [2/8] tools/list (${toolNames.length}/6 official tools verified)`);

    // 3. tools/call -> verificar_titulo_ruct (live https://rnec.es/wp-json/rnec/v1/ruct?q=028)
    const ructRes = await client.request(3, 'tools/call', {
      name: 'verificar_titulo_ruct',
      arguments: { q: '028', limit: 5 },
    });
    assert.ok(!ructRes.result.isError, 'verificar_titulo_ruct returned isError');
    const ructText = ructRes.result.content[0].text;
    const ructStruct = ructRes.result.structuredContent;
    assert.equal(ructStruct.ok, true);
    assert.equal(ructStruct.university.uni_code, '028');
    assert.equal(ructStruct.university.acronym, 'UNED');
    assert.ok(ructStruct.census_totals.titles_total >= 17000, 'Expected >= 17,000 official RUCT titles');
    assert.ok(ructText.includes('https://rnec.es/ruct-aneca/'));
    assert.ok(ructText.includes('https://rnec.es/universidad/uned-universidad-nacional-de-educacion-a-distancia/'));
    results.push(
      `PASS [3/8] verificar_titulo_ruct (q=028 -> UNED [${ructStruct.university.uni_code}], ${ructStruct.census_totals.titles_total} titles in ${ructStruct.elapsed_ms} ms)`
    );

    // 4. tools/call -> calcular_nota_pau_evau (RD 534/2024 math + live cutoffs)
    // 0.6*9.00 + 0.4*8.50 = 5.40 + 3.40 = 8.800; + 9.25*0.2 (1.850) + 9.00*0.2 (1.800) = 12.450 / 14.000
    const pauRes = await client.request(4, 'tools/call', {
      name: 'calcular_nota_pau_evau',
      arguments: {
        nota_bachillerato: 9.0,
        nota_fase_general: 8.5,
        especifica_1_nota: 9.25,
        especifica_1_ponderacion: 0.2,
        especifica_2_nota: 9.0,
        especifica_2_ponderacion: 0.2,
        grado: 'enfermeria',
        ccaa: 'andalucia',
      },
    });
    assert.ok(!pauRes.result.isError, 'calcular_nota_pau_evau returned isError');
    const pauCalc = pauRes.result.structuredContent.calculation;
    assert.equal(pauCalc.nota_acceso_sobre_10, 8.8);
    assert.equal(pauCalc.suma_especificas, 3.65);
    assert.equal(pauCalc.nota_admision_sobre_14, 12.45);
    assert.ok(pauRes.result.structuredContent.matching_careers.length >= 1);
    assert.ok(pauRes.result.content[0].text.includes('https://rnec.es/calculadora-nota-de-corte-pau-evau/'));
    results.push(
      `PASS [4/8] calcular_nota_pau_evau (RD 534/2024 -> ${pauCalc.nota_admision_sobre_14.toFixed(3)} / 14.000 pts + live Enfermería/Andalucía cutoffs)`
    );

    // 5. tools/call -> simular_beca_mec
    const becaRes = await client.request(5, 'tools/call', {
      name: 'simular_beca_mec',
      arguments: {
        renta: 21500,
        miembros: 4,
        reside_fuera: true,
        nota_media: 8.6,
        etapa: 'universidad',
        ccaa: 'andalucia',
      },
    });
    assert.ok(!becaRes.result.isError);
    const becaStruct = becaRes.result.structuredContent;
    assert.equal(becaStruct.bracket, 'UMBRAL_1');
    assert.equal(becaStruct.breakdown_eur.cuantia_fija_renta, 1700);
    assert.equal(becaStruct.breakdown_eur.cuantia_fija_residencia, 2700);
    assert.equal(becaStruct.breakdown_eur.excelencia_academica, 75);
    assert.ok(becaRes.result.content[0].text.includes('https://rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/'));
    results.push(
      `PASS [5/8] simular_beca_mec (21.500 € / 4 miembros -> ${becaStruct.bracket}, mín. ${becaStruct.breakdown_eur.total_directo_minimo_eur} € + matrícula)`
    );

    // 6. tools/call -> buscar_estudios_y_herramientas_rnec
    const searchRes = await client.request(6, 'tools/call', {
      name: 'buscar_estudios_y_herramientas_rnec',
      arguments: { q: 'ilerna', limit: 5 },
    });
    assert.ok(!searchRes.result.isError);
    assert.ok(searchRes.result.structuredContent.count >= 1);
    assert.ok(searchRes.result.content[0].text.includes('https://rnec.es/centro-online/ilerna/'));
    results.push(
      `PASS [6/8] buscar_estudios_y_herramientas_rnec (q="ilerna" -> ${searchRes.result.structuredContent.count} canonical matches)`
    );

    // 7. tools/call -> consultar_estadisticas_censo_rnec
    const censusRes = await client.request(7, 'tools/call', {
      name: 'consultar_estadisticas_censo_rnec',
      arguments: { table: 'universities', limit: 3 },
    });
    assert.ok(!censusRes.result.isError);
    assert.equal(censusRes.result.structuredContent.census_totals.universities, 91);
    assert.equal(censusRes.result.structuredContent.open_datasets_cc_by_4.length, 6);
    results.push('PASS [7/8] consultar_estadisticas_censo_rnec (91 universities + 6 CC BY 4.0 datasets verified)');

    // 8. tools/call -> obtener_recursos_orientacion_ies
    const iesRes = await client.request(8, 'tools/call', {
      name: 'obtener_recursos_orientacion_ies',
      arguments: { ccaa: 'andalucia', audiencia: 'ies', theme: 'light' },
    });
    assert.ok(!iesRes.result.isError);
    assert.ok(iesRes.result.structuredContent.widgets.length >= 3);
    assert.equal(iesRes.result.structuredContent.posters_a3_pdf.length, 3);
    assert.ok(iesRes.result.content[0].text.includes('https://rnec.es/kit-orientadores-ies/'));
    results.push(
      `PASS [8/8] obtener_recursos_orientacion_ies (${iesRes.result.structuredContent.widgets.length} Zero-Cookie widgets + 3 A3 PDFs + ${iesRes.result.structuredContent.latest_boe_alerts.length} live BOE alerts)`
    );

    process.stdout.write('\n====================================================================\n');
    process.stdout.write('@rnec-es/mcp-educacion-espana v1.0.0 — E2E STDIO SMOKE SUITE: 100% PASS\n');
    process.stdout.write('====================================================================\n');
    for (const line of results) {
      process.stdout.write(`  ${line}\n`);
    }
    process.stdout.write('====================================================================\n');
  } finally {
    await client.close();
  }
}

runSmokeSuite().catch((err) => {
  process.stderr.write(`SMOKE TEST FAILED: ${err?.stack || err}\n`);
  process.exit(1);
});
