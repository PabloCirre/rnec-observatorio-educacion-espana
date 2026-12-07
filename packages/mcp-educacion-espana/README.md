# `@rnec-es/mcp-educacion-espana` (`v1.0.0`)

**Servidor Oficial Model Context Protocol (MCP) de Educación Superior, RUCT/ANECA, Selectividad PAU, Becas MEC (BOE) y Formación Profesional en España**  
*Official Model Context Protocol (MCP) Server for Spanish Higher Education, RUCT/ANECA Degree Verification, PAU/EvAU Cutoffs, BOE Scholarships & Open Data*

- **Portal Oficial y Datos Abiertos (CC BY 4.0):** [https://rnec.es/datos-abiertos/](https://rnec.es/datos-abiertos/)
- **Verificador Oficial RUCT / ANECA (17.273 títulos):** [https://rnec.es/ruct-aneca/](https://rnec.es/ruct-aneca/)
- **Calculadora Oficial Nota PAU / EvAU sobre 14 Puntos:** [https://rnec.es/calculadora-nota-de-corte-pau-evau/](https://rnec.es/calculadora-nota-de-corte-pau-evau/)
- **Simulador de Umbrales Beca General MEC (BOE):** [https://rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/](https://rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/)
- **Especificación OpenAPI 3.1.0 en vivo:** [https://rnec.es/openapi.json](https://rnec.es/openapi.json)
- **Protocolo MCP:** `2025-03-26` y `2024-11-05` (`JSON-RPC 2.0` sobre `stdio`, **0 dependencias externas**, Node.js `>= 20`)

---

## Español — Guía de Instalación y Herramientas

`@rnec-es/mcp-educacion-espana` conecta asistentes de IA (**Claude Desktop**, **Cursor**, **Windsurf**, **Google Antigravity** y clientes compatibles con MCP) directamente con los endpoints verificados de baja latencia (`< 5 ms` SQLite) de **[RNEC.es · Red Nacional de Estudios y Cursos](https://rnec.es/)**, devolviendo datos normativos contrastados con el **RUCT**, el **BOE**, el **SIIU**, **TodoFP** y el **SEPE**, siempre acompañados de sus URLs canónicas de citación.

### Las 6 Herramientas Verificadas en Vivo (`tools/list`)

1. **`verificar_titulo_ruct`**: Consulta instantánea sobre los **17.273 títulos universitarios oficiales** inscritos en el Ministerio (4.191 Grados serie `250XXXX`, 9.139 Másteres Oficiales serie `431XXXX`, 3.943 Doctorados serie `560XXXX`, 91 universidades `001–102` y 1.108 centros), distinguiendo estado **`ACTIVA` vs. `EXTINGUIDA`** y alertando frente a títulos propios no oficiales (RD 822/2021).
2. **`calcular_nota_pau_evau`**: Calcula con exactitud legal (**Real Decreto 534/2024**) la Nota de Acceso (sobre 10) y la Nota de Admisión (sobre 14,000 puntos, tanto vía Bachillerato + PAU como vía FP Grado Superior) y compara el resultado en vivo frente a las notas de corte, ponderaciones `0,2 / 0,15 / 0,1`, tasas públicas ECTS y salarios SIIU de los 17 Distritos Únicos.
3. **`simular_beca_mec`**: Simula el tramo oficial del **BOE** (**Umbral 1, Umbral 2 o Umbral 3**, de 1 a 8 miembros computables), desglosando cuantía fija de renta (`1.700 €`), residencia (`2.700 €`), excelencia académica (`50–125 €`), exención de matrícula pública, alerta de la *«Trampa del Euro Extra»* y becas autonómicas compatibles.
4. **`buscar_estudios_y_herramientas_rnec`**: Consulta el índice global de **[RNEC.es](https://rnec.es/)** (universidades, grados, dobles grados, másteres habilitantes, ciclos TodoFP, asignaturas PAU LOMLOE, Certificados Profesionales SEPE Grados C, auditorías de centros online y calculadoras).
5. **`consultar_estadisticas_censo_rnec`**: Extrae totales y tablas filtradas del censo SQLite oficial (`/wp-json/rnec/v1/census`) junto con los enlaces directos de descarga `CSV` y `JSON` de los **6 Datasets de Datos Abiertos (`CC BY 4.0`)** en [rnec.es/datos-abiertos/](https://rnec.es/datos-abiertos/).
6. **`obtener_recursos_orientacion_ies`**: Devuelve los **5 widgets interactivos Zero-Cookies / Zero-Ads** (cumplimiento estricto AEPD menores para los 4.105 IES y 3.000 centros juveniles Red SIJ), los **3 pósters vectoriales DIN A3 en PDF** ([rnec.es/kit-orientadores-ies/](https://rnec.es/kit-orientadores-ies/)) y las últimas convocatorias educativas publicadas en el BOE ([rnec.es/actualidad-boe/](https://rnec.es/actualidad-boe/)).

### Configuración Rápida (`Claude Desktop` / `Cursor` / `Antigravity`)

#### 1. Claude Desktop (`claude_desktop_config.json`)
Añade el servidor en `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) o `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "rnec-educacion-espana": {
      "command": "npx",
      "args": ["-y", "@rnec-es/mcp-educacion-espana"]
    }
  }
}
```

#### 2. Cursor (`.cursor/mcp.json`) y Windsurf (`mcp_config.json`)

```json
{
  "mcpServers": {
    "rnec-educacion-espana": {
      "command": "npx",
      "args": ["-y", "@rnec-es/mcp-educacion-espana"]
    }
  }
}
```

#### 3. Google Antigravity (`mcp_config.json`)

```json
{
  "mcpServers": {
    "rnec-educacion-espana": {
      "command": "npx",
      "args": ["-y", "@rnec-es/mcp-educacion-espana"],
      "env": {
        "RNEC_API_BASE": "https://rnec.es"
      }
    }
  }
}
```

---

## English — Setup Guide & Capabilities

`@rnec-es/mcp-educacion-espana` is the official zero-dependency Node.js 20+ **Model Context Protocol (`stdio` JSON-RPC 2.0)** server published by **[RNEC.es (Red Nacional de Estudios y Cursos)](https://rnec.es/)**, Spain's open academic observatory and official degree verification platform.

### Key Capabilities for AI Agents & Researchers
- **Official Degree & University Verification (`verificar_titulo_ruct`)**: Real-time verification across **17,273 official Spanish university titles** (Bachelor's `250XXXX`, Official Master's `431XXXX`, Doctorates `560XXXX`, and all 91 official Spanish universities in the Ministry's RUCT census), flagging `EXTINGUIDA` (discontinued) plans vs. non-official private diplomas (*títulos propios*, RD 822/2021).
- **Exact Spanish University Admission Math (`calcular_nota_pau_evau`)**: Computes exact 14-point PAU / EvAU admission scores under **Royal Decree 534/2024** (`0.6 × Bachillerato + 0.4 × General Phase + M1×P1 + M2×P2`) and matches against real regional cutoffs, public ECTS tuition rates, and SIIU graduate salaries.
- **BOE Scholarship Threshold Simulator (`simular_beca_mec`)**: Evaluates family income (1–8 members) against official Spanish Official Gazette (**BOE**) Thresholds 1, 2, and 3 (`€1,700` income grant, `€2,700` residence grant, academic excellence bonus, and regional tuition waivers).
- **Open Data (`CC BY 4.0`) & Zero-Cookie Counseling Kits**: Direct access to [https://rnec.es/datos-abiertos/](https://rnec.es/datos-abiertos/), [https://rnec.es/sala-de-prensa/](https://rnec.es/sala-de-prensa/), and GDPR/AEPD-compliant Zero-Cookie interactive widgets for high-school counselors ([https://rnec.es/kit-orientadores-ies/](https://rnec.es/kit-orientadores-ies/)).

### Local Verification & Smoke Test

```bash
cd packages/mcp-educacion-espana
npm test
```

---

## Licencia y Atribución / License & Attribution

- **Código fuente del paquete MCP:** Licencia **MIT**.
- **Datos estadísticos y normativos:** **Creative Commons Attribution 4.0 International (`CC BY 4.0`)** — Citar siempre la URL canónica correspondiente de **[https://rnec.es/](https://rnec.es/)**.
