#!/usr/bin/env node
/**
 * @rnec-es/mcp-educacion-espana — CLI Entrypoint (JSON-RPC 2.0 over stdio)
 * Official Model Context Protocol Server for RNEC.es (Red Nacional de Estudios y Cursos)
 */

import { startStdioServer, SERVER_INFO } from '../src/server.mjs';

const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
  process.stdout.write(`${SERVER_INFO.name} v${SERVER_INFO.version}\n`);
  process.exit(0);
}

if (args.includes('--help') || args.includes('-h')) {
  process.stdout.write(
    [
      `${SERVER_INFO.name} v${SERVER_INFO.version}`,
      'Servidor Oficial Model Context Protocol (MCP 2024-11-05 / 2025-03-26 · JSON-RPC 2.0 stdio) de RNEC.es',
      '',
      'Uso / Usage:',
      '  npx -y @rnec-es/mcp-educacion-espana',
      '  mcp-educacion-espana',
      '',
      'Variables opcionales / Environment variables:',
      '  RNEC_API_BASE   URL base canónica (default: https://rnec.es)',
      '  RNEC_TIMEOUT_MS Timeout HTTP en milisegundos (default: 12000)',
      '',
      'Documentación y Datos Abiertos (CC BY 4.0): https://rnec.es/datos-abiertos/',
      '',
    ].join('\n')
  );
  process.exit(0);
}

startStdioServer();
