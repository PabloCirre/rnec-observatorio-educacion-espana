/**
 * @rnec-es/mcp-educacion-espana (v1.0.0)
 * Official Open-Source Model Context Protocol (MCP) Server for Spanish Education
 * Protocols supported: 2025-03-26 & 2024-11-05 (JSON-RPC 2.0 over stdio)
 * Zero external dependencies — Node.js 20+ native ESM & fetch.
 *
 * Canonical Open Data & API source: https://rnec.es/datos-abiertos/ (CC BY 4.0)
 */

import readline from 'node:readline';

export const SERVER_INFO = {
  name: '@rnec-es/mcp-educacion-espana',
  version: '1.0.0',
};

export const SUPPORTED_PROTOCOLS = ['2025-03-26', '2024-11-05', '2024-10-07'];

const DEFAULT_BASE_URL = (process.env.RNEC_API_BASE || 'https://rnec.es').replace(/\/+$/, '');
const DEFAULT_TIMEOUT_MS = Math.max(2000, Number.parseInt(process.env.RNEC_TIMEOUT_MS || '12000', 10) || 12000);

const EMBED_WIDGETS = [
  {
    slug: 'pau-14',
    title: 'Calculadora de Nota PAU / Selectividad sobre 14 Puntos (RD 534/2024)',
    audience: 'ies',
    height: 470,
    canonical_tool_url: `${DEFAULT_BASE_URL}/calculadora-nota-de-corte-pau-evau/`,
  },
  {
    slug: 'beca-mec',
    title: 'Simulador Oficial de Umbrales y Cuantía Beca MEC + Beca Autonómica',
    audience: 'ies_sij',
    height: 480,
    canonical_tool_url: `${DEFAULT_BASE_URL}/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/`,
  },
  {
    slug: 'calendario-plazos',
    title: 'Radar de Convocatorias y Plazos Oficiales (Becas, PAU, FP y Oposiciones)',
    audience: 'ies_sij',
    height: 460,
    canonical_tool_url: `${DEFAULT_BASE_URL}/calendario-plazos-becas-pau-fp-oposiciones/`,
  },
  {
    slug: 'orientacion-express',
    title: 'Orientador Express de Ramas, Salidas SIIU y Pasarela FP a Universidad',
    audience: 'ies',
    height: 475,
    canonical_tool_url: `${DEFAULT_BASE_URL}/test-orientacion-vocacional-que-estudiar/`,
  },
  {
    slug: 'becas-jovenes',
    title: 'Buscador Municipal de Becas Jóvenes, Inglés Gratis SEPE y 2.ª Oportunidad',
    audience: 'sij',
    height: 475,
    canonical_tool_url: `${DEFAULT_BASE_URL}/becas-estudiar-espana/`,
  },
];

const PRINTABLE_A3_POSTERS = [
  {
    id: 'poster-orientacion-pau-becas-2027',
    title: 'Lámina A3 #1: Fórmula Oficial Selectividad PAU sobre 14 Puntos y Tabla Umbrales Beca MEC 2026/2027',
    format: 'PDF Vectorial DIN A3 (297 × 420 mm · 300 DPI)',
    pdf_url: `${DEFAULT_BASE_URL}/wp-content/themes/rnec-campus/assets/posters/poster-orientacion-pau-becas-2027.pdf`,
  },
  {
    id: 'poster-pasarelas-fp-universidad-2027',
    title: 'Lámina A3 #2: Mapa Completo de Pasarelas LOMLOE – Ley Orgánica de FP (Grados A–E) hacia Grados RUCT',
    format: 'PDF Vectorial DIN A3 (297 × 420 mm · 300 DPI)',
    pdf_url: `${DEFAULT_BASE_URL}/wp-content/themes/rnec-campus/assets/posters/poster-pasarelas-fp-universidad-2027.pdf`,
  },
  {
    id: 'poster-calendario-plazos-estudios-2027',
    title: 'Lámina A3 #3: Cronograma Anual 2026/2027 de Plazos Oficiales (Becas, Preinscripción, FP, SEPE y Oposiciones)',
    format: 'PDF Vectorial DIN A3 (297 × 420 mm · 300 DPI)',
    pdf_url: `${DEFAULT_BASE_URL}/wp-content/themes/rnec-campus/assets/posters/poster-calendario-plazos-estudios-2027.pdf`,
  },
];

const OPEN_DATASETS_CATALOG = [
  {
    slug: 'universidades-precios-ects-ruct',
    title: '91 Universidades Oficiales RUCT y Precios Públicos por Crédito ECTS',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/universidades-precios-ects-ruct/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/universidades-precios-ects-ruct/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/universidades-precios-ects-ruct/?download=json`,
  },
  {
    slug: 'notas-corte-grados-salarios-siiu',
    title: 'Notas de Corte PAU sobre 14 Puntos e Inserción Salarial SIIU por Grado',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/notas-corte-grados-salarios-siiu/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/notas-corte-grados-salarios-siiu/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/notas-corte-grados-salarios-siiu/?download=json`,
  },
  {
    slug: 'umbrales-beca-mec-ayudas-ccaa',
    title: 'Umbrales BOE Beca General MEC (1 a 8 miembros) y Becas Autonómicas',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/umbrales-beca-mec-ayudas-ccaa/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/umbrales-beca-mec-ayudas-ccaa/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/umbrales-beca-mec-ayudas-ccaa/?download=json`,
  },
  {
    slug: 'ciclos-fp-oficial-salidas-convalidaciones',
    title: 'Catálogo Ciclos FP Oficial TodoFP, Empleabilidad y Convalidaciones ECTS',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/ciclos-fp-oficial-salidas-convalidaciones/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/ciclos-fp-oficial-salidas-convalidaciones/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/ciclos-fp-oficial-salidas-convalidaciones/?download=json`,
  },
  {
    slug: 'masteres-habilitantes-oficiales-ruct',
    title: '14/14 Másteres Universitarios Habilitantes Oficiales RUCT y Precios',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/masteres-habilitantes-oficiales-ruct/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/masteres-habilitantes-oficiales-ruct/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/masteres-habilitantes-oficiales-ruct/?download=json`,
  },
  {
    slug: 'observatorio-brecha-tasas-universitarias-17-ccaa',
    title: 'Observatorio RNEC 2027: Brecha Territorial ECTS y Recargos 2.ª/3.ª Matrícula en 17 CCAA',
    url: `${DEFAULT_BASE_URL}/datos-abiertos/observatorio-brecha-tasas-universitarias-17-ccaa/`,
    csv_url: `${DEFAULT_BASE_URL}/datos-abiertos/observatorio-brecha-tasas-universitarias-17-ccaa/?download=csv`,
    json_url: `${DEFAULT_BASE_URL}/datos-abiertos/observatorio-brecha-tasas-universitarias-17-ccaa/?download=json`,
  },
];

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: true,
};

export const TOOLS = [
  {
    name: 'verificar_titulo_ruct',
    description:
      'Verifica en tiempo real cualquier título universitario oficial en España sobre el censo oficial SQLite del RUCT (17.273 Grados 250XXXX, Másteres Oficiales 431XXXX y Doctorados 560XXXX, 91 universidades 001–102 y 1.108 facultades), distinguiendo estado ACTIVA vs EXTINGUIDA y alertando frente a títulos propios no oficiales (RD 822/2021).',
    annotations: {
      title: 'Verificador Oficial de Títulos y Universidades RUCT / ANECA',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        q: {
          type: 'string',
          description:
            'Código RUCT de 7 dígitos (ej. "4310366"), código de universidad de 3 dígitos (ej. "028" para UNED, "008" para UGR), siglas ("UNED", "UCM", "UNIR", "UOC") o denominación del título ("Psicología General Sanitaria", "Medicina").',
        },
        level: {
          type: 'string',
          enum: ['', 'G', 'M', 'D'],
          description: 'Filtro opcional por nivel MECES: "G" (Grado), "M" (Máster Oficial) o "D" (Doctorado). Vacío para todos.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          default: 20,
          description: 'Número máximo de títulos oficiales a devolver (1–100, por defecto 20).',
        },
      },
      required: ['q'],
      additionalProperties: false,
    },
  },
  {
    name: 'calcular_nota_pau_evau',
    description:
      'Calcula con exactitud normativa (Real Decreto 534/2024) la Nota de Acceso (sobre 10) y la Nota de Admisión PAU / EvAU / Selectividad (o acceso directo desde FP Grado Superior) sobre 14,000 puntos, cruzando el resultado en vivo con las notas de corte, ponderaciones 0,2/0,15/0,1, precios ECTS públicos y salarios SIIU de los 17 Distritos Únicos Universitarios.',
    annotations: {
      title: 'Calculadora Oficial de Nota PAU / EvAU sobre 14 Puntos (RD 534/2024)',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        nota_bachillerato: {
          type: 'number',
          minimum: 5,
          maximum: 10,
          description: 'Nota media de Bachillerato (5,00 a 10,00) o nota media final del Ciclo Formativo de Grado Superior (CFGS).',
        },
        nota_fase_general: {
          type: 'number',
          minimum: 0,
          maximum: 10,
          description: 'Calificación media de la Fase de Acceso/General obligatoria de la PAU (0,00 a 10,00; mínimo legal 4,00 según RD 534/2024). Omitir solo si via_fp_grado_superior=true.',
        },
        via_fp_grado_superior: {
          type: 'boolean',
          default: false,
          description: 'Si es true, aplica la fórmula oficial de acceso desde CFGS/FP Grado Superior (la nota media del ciclo actúa directamente como base sobre 10 sin Fase General PAU).',
        },
        especifica_1_nota: {
          type: 'number',
          minimum: 0,
          maximum: 10,
          default: 0,
          description: 'Calificación de la 1.ª materia evaluada para ponderar en Fase de Admisión (solo pondera si es >= 5,00).',
        },
        especifica_1_ponderacion: {
          type: 'number',
          enum: [0.1, 0.15, 0.2],
          default: 0.2,
          description: 'Parámetro oficial de ponderación de la 1.ª materia específica (0.2, 0.15 o 0.1).',
        },
        especifica_2_nota: {
          type: 'number',
          minimum: 0,
          maximum: 10,
          default: 0,
          description: 'Calificación de la 2.ª materia evaluada para ponderar en Fase de Admisión (solo pondera si es >= 5,00).',
        },
        especifica_2_ponderacion: {
          type: 'number',
          enum: [0.1, 0.15, 0.2],
          default: 0.2,
          description: 'Parámetro oficial de ponderación de la 2.ª materia específica (0.2, 0.15 o 0.1).',
        },
        grado: {
          type: 'string',
          description: 'Slug o búsqueda opcional de carrera para contrastar notas de corte reales (ej. "medicina", "enfermeria", "psicologia", "ingenieria-informatica", "derecho").',
        },
        ccaa: {
          type: 'string',
          description: 'Slug opcional de Comunidad Autónoma para consultar precios ECTS públicos y cortes del distrito (ej. "andalucia", "madrid", "cataluna", "valencia", "galicia").',
        },
      },
      required: ['nota_bachillerato'],
      additionalProperties: false,
    },
  },
  {
    name: 'simular_beca_mec',
    description:
      'Simula la elegibilidad y cuantía estimada de la Beca General del Ministerio de Educación (Beca MEC) aplicando los Umbrales Oficiales de Renta Familiar del BOE (Umbral 1, 2 y 3 de 1 a 8 miembros), cuantías fijas de renta (1.700 €), residencia (2.700 €), excelencia académica (50–125 €), beca básica (300/350 €) y becas autonómicas complementarias.',
    annotations: {
      title: 'Simulador Oficial de Umbrales y Cuantías Beca MEC (BOE)',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        renta: {
          type: 'number',
          minimum: 0,
          description: 'Renta neta computable anual de la unidad familiar en euros (ej. 21500).',
        },
        miembros: {
          type: 'integer',
          minimum: 1,
          maximum: 8,
          default: 4,
          description: 'Número de miembros computables de la unidad familiar (1 a 8).',
        },
        reside_fuera: {
          type: 'boolean',
          default: false,
          description: 'True si el estudiante acredita cambio de residencia fuera del domicilio familiar durante el curso escolar.',
        },
        nota_media: {
          type: 'number',
          minimum: 5,
          maximum: 10,
          default: 7.5,
          description: 'Nota media académica para calcular la cuantía fija por excelencia (50 € a 125 € a partir de 8,00 puntos).',
        },
        etapa: {
          type: 'string',
          enum: ['universidad', 'master', 'fp', 'bachillerato', 'fp_basica', 'idiomas'],
          default: 'universidad',
          description: 'Nivel de estudios oficiales para los que solicita la beca.',
        },
        ccaa: {
          type: 'string',
          description: 'Filtro opcional de Comunidad Autónoma para listar becas autonómicas compatibles o de rescate (ej. "andalucia", "galicia", "madrid", "valencia", "cataluna", "pais-vasco").',
        },
      },
      required: ['renta', 'miembros'],
      additionalProperties: false,
    },
  },
  {
    name: 'buscar_estudios_y_herramientas_rnec',
    description:
      'Busca en el índice global verificado de RNEC.es universidades públicas y privadas, grados oficiales, dobles grados, másteres habilitantes, ciclos formativos de FP, asignaturas PAU LOMLOE, Certificados Profesionales SEPE (Grados C), centros online auditados (ILERNA, MEDAC, UNIR, UOC, VIU, UDIMA) y calculadoras interactivas.',
    annotations: {
      title: 'Buscador Global de Estudios, Centros Online y Calculadoras RNEC.es',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        q: {
          type: 'string',
          description: 'Término de búsqueda (ej. "ilerna", "psicologia", "pau", "certificado profesional", "doble grado", "oposiciones"). Vacío para obtener las herramientas principales.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 50,
          default: 15,
          description: 'Máximo de resultados a devolver (1–50).',
        },
      },
      required: ['q'],
      additionalProperties: false,
    },
  },
  {
    name: 'consultar_estadisticas_censo_rnec',
    description:
      'Consulta métricas agregadas y tablas filtradas del Censo Oficial RUCT en SQLite (/wp-json/rnec/v1/census: 17.273 títulos, 91 universidades, 1.108 centros/facultades y oleadas SEO) junto con los enlaces de descarga CSV/JSON de los 6 Datasets de Datos Abiertos de RNEC.es bajo licencia CC BY 4.0.',
    annotations: {
      title: 'Estadísticas del Censo Universitario RUCT y Portal de Datos Abiertos CC BY 4.0',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        table: {
          type: 'string',
          enum: ['summary', 'ruct_titles', 'universities', 'centers'],
          default: 'summary',
          description: 'Tabla del censo a consultar: "summary" (totales globales), "universities" (91 universidades), "centers" (1.108 facultades/escuelas) o "ruct_titles" (17.273 títulos).',
        },
        q: {
          type: 'string',
          description: 'Filtro opcional de texto sobre denominación de título, universidad o facultad.',
        },
        level: {
          type: 'string',
          enum: ['', 'G', 'M', 'D'],
          description: 'Filtro opcional por nivel académico en ruct_titles ("G", "M", "D").',
        },
        status: {
          type: 'string',
          enum: ['', 'ACTIVA', 'EXTINGUIDA'],
          description: 'Filtro opcional por estado administrativo RUCT ("ACTIVA" o "EXTINGUIDA").',
        },
        uni: {
          type: 'string',
          description: 'Código RUCT de 3 dígitos (ej. "028", "008") o slug de universidad para filtrar títulos o centros.',
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 100,
          default: 15,
          description: 'Límite de filas devueltas (1–100).',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'obtener_recursos_orientacion_ies',
    description:
      'Devuelve el Kit Oficial Gratuito de RNEC.es para Departamentos de Orientación de IES (4.105 institutos) y Concejalías de Juventud / Red SIJ: URLs y códigos HTML de los 5 widgets embebibles Zero-Cookies / Zero-Ads (aptos menores AEPD), los 3 pósters vectoriales DIN A3 en PDF imprimible y las últimas convocatorias educativas publicadas en el BOE.',
    annotations: {
      title: 'Kit Oficial de Orientación IES, Red SIJ, Pósters A3 y Alertas BOE',
      ...READ_ONLY_ANNOTATIONS,
    },
    inputSchema: {
      type: 'object',
      properties: {
        ccaa: {
          type: 'string',
          default: 'nacional',
          description: 'Comunidad Autónoma para personalizar precios ECTS, notas de corte y becas de los widgets (ej. "nacional", "andalucia", "madrid", "cataluna", "valencia", "galicia", "pais-vasco").',
        },
        audiencia: {
          type: 'string',
          enum: ['todos', 'ies', 'sij'],
          default: 'todos',
          description: 'Perfil destinatario: "ies" (Departamentos de Orientación de Institutos), "sij" (Concejalías de Juventud / Red SIJ) o "todos".',
        },
        theme: {
          type: 'string',
          enum: ['light', 'compact'],
          default: 'light',
          description: 'Variante visual del widget embebible sin cookies ("light" o "compact").',
        },
      },
      additionalProperties: false,
    },
  },
];

const RESOURCES = [
  {
    uri: 'rnec://datos-abiertos/catalogo',
    name: 'Catálogo de Datos Abiertos RNEC.es (RISP · CC BY 4.0)',
    description: '6 conjuntos de datos abiertos verificados (CSV + JSON) sobre universidades RUCT, notas de corte PAU, salarios SIIU, Beca MEC y FP oficial.',
    mimeType: 'application/json',
  },
  {
    uri: 'rnec://geo/llms.txt',
    name: 'Índice Estructurado LLMs de RNEC.es (/llms.txt)',
    description: 'Índice compacto en vivo (< 28 KB) de herramientas, observatorios y guías normativas de RNEC.es.',
    mimeType: 'text/plain',
  },
  {
    uri: 'rnec://api/openapi.json',
    name: 'Especificación OpenAPI 3.1.0 de RNEC.es (/openapi.json)',
    description: 'Esquema OpenAPI 3.1.0 de los endpoints públicos /wp-json/rnec/v1/* y /datos-abiertos/*.',
    mimeType: 'application/json',
  },
];

const PROMPTS = [
  {
    name: 'auditoria-oficialidad-y-beca-estudiante',
    description: 'Verifica si el título universitario deseado es oficial en el RUCT, calcula la nota PAU sobre 14 y simula la Beca MEC del estudiante con citas verificadas de RNEC.es.',
    arguments: [
      { name: 'estudio', description: 'Nombre o código RUCT del Grado o Máster a verificar', required: true },
      { name: 'renta_familiar', description: 'Renta familiar anual en euros', required: false },
      { name: 'miembros_familia', description: 'Miembros computables en el hogar (1-8)', required: false },
    ],
  },
];

function resolveCanonicalUrl(urlOrPath, baseUrl = DEFAULT_BASE_URL) {
  const raw = String(urlOrPath || '').trim();
  if (!raw) return `${baseUrl}/`;
  if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
  return `${baseUrl}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

function stripHtmlTags(str) {
  return String(str || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

async function fetchRnecJson(pathWithQuery, { baseUrl = DEFAULT_BASE_URL, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const targetUrl = resolveCanonicalUrl(pathWithQuery, baseUrl);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'User-Agent': `${SERVER_INFO.name}/${SERVER_INFO.version} (+https://rnec.es/datos-abiertos/)`,
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} al consultar ${targetUrl}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchRnecText(pathWithQuery, { baseUrl = DEFAULT_BASE_URL, timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const targetUrl = resolveCanonicalUrl(pathWithQuery, baseUrl);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        Accept: 'text/plain, application/json;q=0.9, */*;q=0.8',
        'User-Agent': `${SERVER_INFO.name}/${SERVER_INFO.version} (+https://rnec.es/datos-abiertos/)`,
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} al consultar ${targetUrl}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function calculateExcellenceEur(notaMedia) {
  const n = Number(notaMedia);
  if (!Number.isFinite(n) || n < 8.0) return 0;
  if (n >= 9.5) return 125;
  if (n >= 9.0) return 100;
  if (n >= 8.5) return 75;
  return 50;
}

/**
 * Tool 1: verificar_titulo_ruct
 */
async function toolVerificarTituloRuct(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const q = String(args.q ?? '').trim();
  if (!q) {
    throw new Error('El parámetro "q" (código RUCT, sigla universitaria o nombre del título) es obligatorio.');
  }
  const level = ['G', 'M', 'D'].includes(String(args.level || '').toUpperCase())
    ? String(args.level).toUpperCase()
    : '';
  const limit = Math.max(1, Math.min(100, Number.parseInt(String(args.limit || 20), 10) || 20));

  const params = new URLSearchParams({ q, limit: String(limit) });
  if (level) params.set('level', level);

  const data = await fetchRnecJson(`/wp-json/rnec/v1/ruct?${params.toString()}`, options);
  const citations = new Set([
    `${baseUrl}/ruct-aneca/`,
    `${baseUrl}/datos-abiertos/`,
  ]);

  if (data?.university?.uni_url) {
    citations.add(resolveCanonicalUrl(data.university.uni_url, baseUrl));
  }
  if (data?.exact_title?.uni_url) {
    citations.add(resolveCanonicalUrl(data.exact_title.uni_url, baseUrl));
  }
  if (Array.isArray(data?.results)) {
    for (const row of data.results.slice(0, 8)) {
      if (row?.uni_url) citations.add(resolveCanonicalUrl(row.uni_url, baseUrl));
    }
  }

  const lines = [
    `### Verificación Oficial RUCT / ANECA — Consulta: "${q}"`,
    `- **Censo Oficial Conectado:** ${data?.census_totals?.titles_total ?? 17273} títulos universitarios (${data?.census_totals?.grados ?? 4191} Grados · ${data?.census_totals?.masteres ?? 9139} Másteres Oficiales · ${data?.census_totals?.doctorados ?? 3943} Doctorados · ${data?.census_totals?.universities ?? 91} Universidades · Latencia SQLite: ${data?.elapsed_ms ?? 0} ms)`,
    `- **Tipo de coincidencia:** \`${data?.match_type || 'search'}\` · **Total coincidencias:** ${data?.total_matches ?? 0}`,
  ];

  if (data?.alert) {
    lines.push(`- **ALERTA NORMATIVA (${data.alert.type}):** ${data.alert.title} — ${data.alert.message}`);
  }
  if (data?.extinct_warning) {
    lines.push(`- **AVISO DE EXTINCIÓN (${data.extinct_warning.type}):** ${data.extinct_warning.message}`);
  }

  if (data?.university) {
    const u = data.university;
    lines.push(
      '',
      `#### Universidad Oficial Inscrita en el RUCT: [${u.uni_code}] ${u.acronym} — ${u.name}`,
      `- **Naturaleza y Modalidad:** ${u.type} · ${u.modality} (${u.ccaa} — ${u.city})`,
      `- **Precios ECTS verificados:** Grado: ${u.grado_price || 'Consultar'} · Máster Oficial: ${u.master_price || 'Consultar'}`,
      `- **Oferta Oficial Activa:** ${u.active_grados} Grados · ${u.active_masteres} Másteres Oficiales · ${u.active_doctorados} Doctorados`,
      `- **Ficha Canónica:** ${resolveCanonicalUrl(u.uni_url, baseUrl)}`
    );
  }

  if (data?.exact_title) {
    const t = data.exact_title;
    lines.push(
      '',
      `#### Título Exacto Localizado: Código RUCT ${t.code} (${t.status})`,
      `- **Denominación Oficial:** ${t.name}`,
      `- **Nivel MECES:** ${t.level_label}${t.ects ? ` · ${t.ects} ECTS` : ''}${t.branch ? ` · Rama: ${t.branch}` : ''}`,
      `- **Universidad Responsable:** [${t.uni_code}] ${t.uni_name} (${resolveCanonicalUrl(t.uni_url, baseUrl)})`
    );
    if (t.alert_text) {
      lines.push(`- **Advertencia:** ${t.alert_text}`);
    }
  } else if (Array.isArray(data?.results) && data.results.length > 0) {
    lines.push('', `#### Títulos Oficiales Encontrados (mostrando ${data.results.length} de ${data.total_matches}):`);
    for (const r of data.results) {
      const uniLink = r.uni_url ? ` — ${resolveCanonicalUrl(r.uni_url, baseUrl)}` : '';
      lines.push(
        `- **RUCT \`${r.code}\`** [${r.status}] (${r.level}) **${r.name}** · [${r.uni_code}] ${r.uni_name}${uniLink}`
      );
    }
  }

  const citationList = Array.from(citations);
  lines.push('', '#### Fuentes Canónicas para Citación:', ...citationList.map((u) => `- ${u}`));

  const structured = {
    source: 'RNEC.es · Censo Oficial RUCT (Ministerio de Ciencia, Innovación y Universidades)',
    citations: citationList,
    ...data,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

/**
 * Tool 2: calcular_nota_pau_evau
 */
async function toolCalcularNotaPauEvau(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const bach = Number(args.nota_bachillerato);
  if (!Number.isFinite(bach) || bach < 5 || bach > 10) {
    throw new Error('El parámetro "nota_bachillerato" debe estar comprendido entre 5.00 y 10.00.');
  }

  const viaFp = Boolean(args.via_fp_grado_superior);
  const fg = viaFp ? bach : Number(args.nota_fase_general ?? 0);
  if (!viaFp && (!Number.isFinite(fg) || fg < 0 || fg > 10)) {
    throw new Error('El parámetro "nota_fase_general" debe estar entre 0.00 y 10.00 (o indicar via_fp_grado_superior=true).');
  }

  const m1 = Math.max(0, Math.min(10, Number(args.especifica_1_nota ?? 0) || 0));
  const p1 = [0.1, 0.15, 0.2].includes(Number(args.especifica_1_ponderacion))
    ? Number(args.especifica_1_ponderacion)
    : 0.2;
  const m2 = Math.max(0, Math.min(10, Number(args.especifica_2_nota ?? 0) || 0));
  const p2 = [0.1, 0.15, 0.2].includes(Number(args.especifica_2_ponderacion))
    ? Number(args.especifica_2_ponderacion)
    : 0.2;

  const cumpleMinimoFaseGeneral = viaFp ? true : fg >= 4.0;
  const notaAcceso10 = viaFp
    ? Number(bach.toFixed(3))
    : Number((0.6 * bach + 0.4 * fg).toFixed(3));
  const cumpleNotaAcceso5 = cumpleMinimoFaseGeneral && notaAcceso10 >= 5.0;

  const puntosM1 = cumpleNotaAcceso5 && m1 >= 5.0 ? Number((m1 * p1).toFixed(3)) : 0;
  const puntosM2 = cumpleNotaAcceso5 && m2 >= 5.0 ? Number((m2 * p2).toFixed(3)) : 0;
  const sumaEspecificas = Number((puntosM1 + puntosM2).toFixed(3));
  const notaAdmision14 = cumpleNotaAcceso5
    ? Number(Math.min(14, notaAcceso10 + sumaEspecificas).toFixed(3))
    : notaAcceso10;

  const cutParams = new URLSearchParams();
  if (args.grado) cutParams.set('q', String(args.grado).trim());
  if (args.ccaa) cutParams.set('ccaa', String(args.ccaa).trim().toLowerCase());

  const cutoffsData = await fetchRnecJson(
    `/wp-json/rnec/v1/notas-corte${cutParams.toString() ? `?${cutParams.toString()}` : ''}`,
    options
  );

  const citations = new Set([
    `${baseUrl}/calculadora-nota-de-corte-pau-evau/`,
    `${baseUrl}/notas-de-corte/`,
    `${baseUrl}/pau/`,
  ]);

  const careerComparisons = (Array.isArray(cutoffsData?.careers) ? cutoffsData.careers : [])
    .slice(0, 10)
    .map((c) => {
      const minCut = Number(c.cutoff_min || 5.0);
      const margin = Number((notaAdmision14 - minCut).toFixed(3));
      const url = resolveCanonicalUrl(c.url, baseUrl);
      citations.add(url);
      return {
        slug: c.slug,
        name: c.name,
        branch: c.branch,
        cutoff_range: c.cutoff_range,
        cutoff_min: minCut,
        pond_02: c.pond_02,
        siiu_salary: c.siiu_salary,
        supera_corte_minimo: cumpleNotaAcceso5 && notaAdmision14 >= minCut,
        margen_sobre_minimo: margin,
        url,
      };
    });

  const districts = (Array.isArray(cutoffsData?.districts) ? cutoffsData.districts : []).slice(0, 5).map((d) => {
    const url = resolveCanonicalUrl(d.url, baseUrl);
    citations.add(url);
    return {
      ccaa_slug: d.ccaa_slug,
      name: d.name,
      distrito: d.distrito,
      ects_pub: d.ects_pub,
      bonif: d.bonif,
      url,
    };
  });

  const citationList = Array.from(citations);
  const statusLine = !cumpleMinimoFaseGeneral
    ? 'NO APTO EN FASE GENERAL: El RD 534/2024 exige un mínimo de 4,000 puntos en la Fase General para promediar con Bachillerato.'
    : !cumpleNotaAcceso5
      ? 'NO ALCANZA EL 5,000 DE ACCESO: El RD 534/2024 exige que (0,6 × Bachillerato + 0,4 × Fase General) sea >= 5,000 puntos para sumar ponderaciones.'
      : `APTO · Acceso universitario habilitado (${viaFp ? 'Vía directa CFGS FP Grado Superior' : 'Fórmula RD 534/2024 60% Bachillerato + 40% PAU'}).`;

  const lines = [
    `### Cálculo Oficial de Nota de Admisión PAU / EvAU (RD 534/2024)`,
    `- **Nota de Admisión Final (sobre 14):** **${notaAdmision14.toFixed(3)} / 14,000 puntos**`,
    `- **Nota de Acceso Base (sobre 10):** ${notaAcceso10.toFixed(3)} / 10,000 puntos`,
    `- **Puntos Fase de Admisión (Específicas):** +${sumaEspecificas.toFixed(3)} puntos (M1: ${m1.toFixed(2)} × ${p1} = +${puntosM1.toFixed(3)} · M2: ${m2.toFixed(2)} × ${p2} = +${puntosM2.toFixed(3)})`,
    `- **Veredicto Normativo:** ${statusLine}`,
  ];

  if (careerComparisons.length > 0) {
    lines.push('', '#### Comparativa en Vivo frente a Notas de Corte Oficiales:');
    for (const c of careerComparisons) {
      const badge = c.supera_corte_minimo ? 'SUPERA CORTE MÍNIMO' : 'POR DEBAJO DEL CORTE MÍNIMO';
      lines.push(
        `- **${c.name}** (${c.cutoff_range}) → **${badge}** (${c.margen_sobre_minimo >= 0 ? '+' : ''}${c.margen_sobre_minimo.toFixed(3)} pts) · Pondera 0,2: ${c.pond_02} · ${c.url}`
      );
    }
  }

  if (districts.length > 0 && args.ccaa) {
    for (const d of districts) {
      lines.push(
        '',
        `#### Distrito Universitario: ${d.name} (${d.distrito})`,
        `- **Precio Público ECTS:** ${d.ects_pub}`,
        `- **Bonificación Autonómica:** ${d.bonif}`,
        `- **Ficha Regional:** ${d.url}`
      );
    }
  }

  lines.push('', '#### Fuentes Canónicas para Citación:', ...citationList.map((u) => `- ${u}`));

  const structured = {
    ok: true,
    regulation: 'Real Decreto 534/2024, de 11 de junio (PAU)',
    calculation: {
      via_fp_grado_superior: viaFp,
      nota_bachillerato: bach,
      nota_fase_general: viaFp ? null : fg,
      cumple_minimo_fase_general_4: cumpleMinimoFaseGeneral,
      cumple_minimo_acceso_5: cumpleNotaAcceso5,
      nota_acceso_sobre_10: notaAcceso10,
      puntos_especifica_1: puntosM1,
      puntos_especifica_2: puntosM2,
      suma_especificas: sumaEspecificas,
      nota_admision_sobre_14: notaAdmision14,
    },
    matching_careers: careerComparisons,
    districts,
    citations: citationList,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

/**
 * Tool 3: simular_beca_mec
 */
async function toolSimularBecaMec(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const renta = Number(args.renta);
  const miembros = Math.max(1, Math.min(8, Number.parseInt(String(args.miembros ?? 4), 10) || 4));
  if (!Number.isFinite(renta) || renta < 0) {
    throw new Error('El parámetro "renta" debe ser un importe numérico >= 0 en euros.');
  }

  const resideFuera = Boolean(args.reside_fuera);
  const notaMedia = Number.isFinite(Number(args.nota_media)) ? Number(args.nota_media) : 7.5;
  const etapa = String(args.etapa || 'universidad').toLowerCase();

  const params = new URLSearchParams({
    renta: String(renta),
    miembros: String(miembros),
  });
  if (args.ccaa) params.set('ccaa', String(args.ccaa).trim());
  if (etapa && etapa !== 'fp_basica') params.set('etapa', etapa);

  const apiData = await fetchRnecJson(`/wp-json/rnec/v1/becas?${params.toString()}`, options);
  const thTable = apiData?.thresholds_boe_2026_2027?.family_income_thresholds_eur || {};
  const th = thTable[String(miembros)] || { umbral_1: 22107, umbral_2: 38242, umbral_3: 40773 };

  const isUni = etapa === 'universidad' || etapa === 'master';
  const excelencia = renta <= th.umbral_3 ? calculateExcellenceEur(notaMedia) : 0;

  let bracket = 'FUERA_DE_UMBRAL';
  let fijaRenta = 0;
  let fijaResidencia = 0;
  let becaBasica = 0;
  let variableMinima = 0;
  let exencionMatricula = false;
  let cliffAlert = null;

  if (renta <= th.umbral_1) {
    bracket = 'UMBRAL_1';
    fijaRenta = 1700;
    fijaResidencia = resideFuera ? 2700 : 0;
    variableMinima = 60;
    exencionMatricula = isUni;
  } else if (renta <= th.umbral_2) {
    bracket = 'UMBRAL_2';
    fijaRenta = 0;
    fijaResidencia = resideFuera ? 2700 : 0;
    becaBasica = !isUni ? (etapa === 'fp_basica' ? 350 : 300) : 0;
    variableMinima = 60;
    exencionMatricula = isUni;
    if (renta - th.umbral_1 <= 1500) {
      cliffAlert = `Atención («Trampa del Euro Extra» BOE): Superas el Umbral 1 (${th.umbral_1} €) por ${Math.round(renta - th.umbral_1)} €, lo que resta los 1.700 € de cuantía fija de renta, aunque conservas matrícula gratuita y residencia (2.700 €).`;
    }
  } else if (renta <= th.umbral_3) {
    bracket = 'UMBRAL_3';
    exencionMatricula = isUni;
    becaBasica = !isUni ? (etapa === 'fp_basica' ? 350 : 300) : 0;
  }

  const totalDirectEurMin = fijaRenta + fijaResidencia + becaBasica + excelencia + variableMinima;

  const citations = new Set([
    `${baseUrl}/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/`,
    `${baseUrl}/becas-estudiar-espana/`,
    `${baseUrl}/sala-de-prensa/`,
  ]);

  const regionalPrograms = (Array.isArray(apiData?.programs) ? apiData.programs : []).map((p) => {
    const url = resolveCanonicalUrl(p.url, baseUrl);
    citations.add(url);
    return { ...p, url };
  });

  const citationList = Array.from(citations);

  const lines = [
    `### Simulación Oficial Beca General MEC (BOE 2026/2027) — ${miembros} miembros · Renta: ${renta.toLocaleString('es-ES')} €`,
    `- **Tramo Adjudicado:** **${bracket}** (Techos BOE para ${miembros} miembros: U1 = ${th.umbral_1.toLocaleString('es-ES')} € · U2 = ${th.umbral_2.toLocaleString('es-ES')} € · U3 = ${th.umbral_3.toLocaleString('es-ES')} €)`,
    `- **Veredicto API RNEC:** ${apiData?.simulation?.verdict || bracket}`,
    `- **Importe Directo Mínimo Garantizado (sin contar tramo variable adicional):** **${totalDirectEurMin.toLocaleString('es-ES')} €**${exencionMatricula ? ' + **Exención 100 % Matrícula Pública ECTS**' : ''}`,
    `  - Cuantía fija ligada a la renta: **${fijaRenta} €**`,
    `  - Cuantía fija ligada a la residencia (${resideFuera ? 'reside fuera' : 'sin cambio de residencia'}): **${fijaResidencia} €**`,
    `  - Excelencia académica (nota ${notaMedia.toFixed(2)}): **${excelencia} €**`,
    `  - Beca básica / Variable mínima: **${becaBasica + variableMinima} €** (más suplemento variable según fórmula ponderal MEC)`,
  ];

  if (cliffAlert) {
    lines.push(`- **Alerta Observatorio RNEC:** ${cliffAlert}`);
  }

  if (regionalPrograms.length > 0) {
    lines.push('', '#### Becas Autonómicas y Programas Compatibles Verificados:');
    for (const p of regionalPrograms.slice(0, 8)) {
      lines.push(`- **${p.name}** (${p.ccaa}) → ${p.amount} · ${p.url}`);
    }
  }

  lines.push('', '#### Fuentes Canónicas para Citación:', ...citationList.map((u) => `- ${u}`));

  const structured = {
    ok: true,
    legal_basis: apiData?.thresholds_boe_2026_2027?.legal_basis,
    input: { renta, miembros, reside_fuera: resideFuera, nota_media: notaMedia, etapa, ccaa: args.ccaa || null },
    thresholds_eur: th,
    bracket,
    breakdown_eur: {
      cuantia_fija_renta: fijaRenta,
      cuantia_fija_residencia: fijaResidencia,
      beca_basica: becaBasica,
      excelencia_academica: excelencia,
      cuantia_variable_minima: variableMinima,
      total_directo_minimo_eur: totalDirectEurMin,
      exencion_matricula_publica_100: exencionMatricula,
    },
    cliff_alert: cliffAlert,
    compatible_programs: regionalPrograms,
    citations: citationList,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

/**
 * Tool 4: buscar_estudios_y_herramientas_rnec
 */
async function toolBuscarEstudiosYHerramientas(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const q = String(args.q ?? '').trim();
  const limit = Math.max(1, Math.min(50, Number.parseInt(String(args.limit || 15), 10) || 15));

  const params = new URLSearchParams({ limit: String(limit) });
  if (q) params.set('q', q);

  const rawItems = await fetchRnecJson(`/wp-json/rnec/v1/search-index?${params.toString()}`, options);
  const items = (Array.isArray(rawItems) ? rawItems : []).slice(0, limit).map((it) => ({
    title: it.t,
    category: it.c,
    url: resolveCanonicalUrl(it.u, baseUrl),
    keywords: it.k,
  }));

  const citations = [
    `${baseUrl}/`,
    ...items.slice(0, 8).map((i) => i.url),
  ];
  const uniqueCitations = Array.from(new Set(citations));

  const lines = [
    `### Buscador Global de Estudios, Centros Online y Calculadoras RNEC.es — "${q || 'Destacados'}" (${items.length} resultados)`,
  ];

  if (items.length === 0) {
    lines.push('- No se encontraron fichas directas en el índice rápido; prueba con `verificar_titulo_ruct` para consultar los 17.273 títulos oficiales del RUCT.');
  } else {
    for (const item of items) {
      lines.push(`- **[${item.category}] ${item.title}** → ${item.url}`);
    }
  }

  lines.push('', '#### Fuentes Canónicas para Citación:', ...uniqueCitations.map((u) => `- ${u}`));

  const structured = {
    ok: true,
    query: q,
    count: items.length,
    results: items,
    citations: uniqueCitations,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

/**
 * Tool 5: consultar_estadisticas_censo_rnec
 */
async function toolConsultarEstadisticasCenso(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const table = ['summary', 'ruct_titles', 'universities', 'centers'].includes(String(args.table || 'summary'))
    ? String(args.table || 'summary')
    : 'summary';
  const limit = Math.max(1, Math.min(100, Number.parseInt(String(args.limit || 15), 10) || 15));

  const params = new URLSearchParams({ limit: String(limit) });
  if (table !== 'summary') params.set('table', table);
  if (args.q) params.set('q', String(args.q).trim());
  if (args.level) params.set('level', String(args.level).trim().toUpperCase());
  if (args.status) params.set('status', String(args.status).trim().toUpperCase());
  if (args.uni) params.set('uni', String(args.uni).trim());

  const censusData = await fetchRnecJson(`/wp-json/rnec/v1/census?${params.toString()}`, options);
  const totals = censusData?.census_totals || {};

  const datasets = OPEN_DATASETS_CATALOG.map((d) => ({
    ...d,
    url: resolveCanonicalUrl(d.url.replace(DEFAULT_BASE_URL, ''), baseUrl),
    csv_url: resolveCanonicalUrl(d.csv_url.replace(DEFAULT_BASE_URL, ''), baseUrl),
    json_url: resolveCanonicalUrl(d.json_url.replace(DEFAULT_BASE_URL, ''), baseUrl),
  }));

  const citations = [
    `${baseUrl}/datos-abiertos/`,
    `${baseUrl}/sala-de-prensa/`,
    `${baseUrl}/directorio-universidades-espana/`,
    `${baseUrl}/ruct-aneca/`,
  ];

  const rows = censusData?.items || censusData?.results || [];
  const lines = [
    `### Estadísticas Oficiales del Censo Universitario RUCT y Portal de Datos Abiertos RNEC.es`,
    `- **Títulos Oficiales Totales en SQLite:** **${(totals.titles_total ?? 0).toLocaleString('es-ES')}** (${(totals.activas ?? 0).toLocaleString('es-ES')} ACTIVAS · ${(totals.extinguidas ?? 0).toLocaleString('es-ES')} EXTINGUIDAS)`,
    `- **Desglose por Nivel MECES:** ${(totals.grados ?? 0).toLocaleString('es-ES')} Grados · ${(totals.masteres ?? 0).toLocaleString('es-ES')} Másteres Oficiales · ${(totals.doctorados ?? 0).toLocaleString('es-ES')} Programas de Doctorado`,
    `- **Instituciones y Centros:** ${totals.universities ?? 91} Universidades Oficiales · ${(totals.centers ?? 1108).toLocaleString('es-ES')} Facultades y Escuelas RUCT`,
    `- **Oleada SEO Activa:** Wave ${censusData?.active_seo_wave ?? 1} · **Tiempo de consulta SQLite:** ${censusData?.elapsed_ms ?? 0} ms`,
  ];

  if (rows.length > 0) {
    lines.push('', `#### Muestra de Registros (${table} · ${rows.length} filas):`);
    for (const r of rows.slice(0, 12)) {
      if (r.uni_code && r.acronym) {
        lines.push(`- **[${r.uni_code}] ${r.acronym} — ${r.name}** (${r.type} · ${r.ccaa}) → Grado: ${r.grado_price} · ${resolveCanonicalUrl(r.uni_url, baseUrl)}`);
      } else if (r.center_code) {
        lines.push(`- **Centro RUCT \`${r.center_code}\` — ${r.name}** (${r.uni_name}) · ${r.degrees_count} títulos → ${resolveCanonicalUrl(r.center_url || r.uni_url, baseUrl)}`);
      } else if (r.code) {
        lines.push(`- **RUCT \`${r.code}\` [${r.status}]** (${r.level}) ${r.name} — ${r.uni_name}`);
      }
    }
  }

  lines.push('', '#### 6 Datasets de Datos Abiertos (CC BY 4.0 · Descarga Directa CSV/JSON):');
  for (const ds of datasets) {
    lines.push(`- **${ds.title}:** Ficha ${ds.url} · [CSV](${ds.csv_url}) · [JSON](${ds.json_url})`);
  }

  lines.push('', '#### Fuentes Canónicas para Citación:', ...citations.map((u) => `- ${u}`));

  const structured = {
    ok: true,
    license: 'Creative Commons Attribution 4.0 International (CC BY 4.0)',
    census_totals: totals,
    active_seo_wave: censusData?.active_seo_wave ?? 1,
    seo_wave_gates: censusData?.seo_wave_gates || null,
    elapsed_ms: censusData?.elapsed_ms ?? 0,
    table,
    rows,
    open_datasets_cc_by_4: datasets,
    citations,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

/**
 * Tool 6: obtener_recursos_orientacion_ies
 */
async function toolObtenerRecursosOrientacionIes(args = {}, options = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
  const ccaa = String(args.ccaa || 'nacional').trim().toLowerCase() || 'nacional';
  const audiencia = ['todos', 'ies', 'sij'].includes(String(args.audiencia || 'todos'))
    ? String(args.audiencia || 'todos')
    : 'todos';
  const theme = args.theme === 'compact' ? 'compact' : 'light';

  let boeAlerts = [];
  try {
    const rawAlerts = await fetchRnecJson('/wp-json/wp/v2/rnec_boe_alert?per_page=5', options);
    if (Array.isArray(rawAlerts)) {
      boeAlerts = rawAlerts.map((a) => ({
        id: a.id,
        date: a.date,
        title: stripHtmlTags(a?.title?.rendered || ''),
        excerpt: stripHtmlTags(a?.excerpt?.rendered || ''),
        url: resolveCanonicalUrl(a.link, baseUrl),
      }));
    }
  } catch {
    boeAlerts = [];
  }

  const widgets = EMBED_WIDGETS.filter((w) => {
    if (audiencia === 'todos') return true;
    return w.audience === audiencia || w.audience === 'ies_sij';
  }).map((w) => {
    const embedUrl = `${baseUrl}/embed/${w.slug}/?ccaa=${encodeURIComponent(ccaa)}&theme=${encodeURIComponent(theme)}`;
    const targetUrl = resolveCanonicalUrl(w.canonical_tool_url.replace(DEFAULT_BASE_URL, ''), baseUrl);
    const iframeHtml = [
      '<!-- Kit Oficial Gratuito RNEC.es · 0 Cookies · 0 Publicidad · Apto Menores AEPD -->',
      `<iframe src="${embedUrl}" title="${w.title}" width="100%" height="${w.height}" style="border:1px solid #CBD5E1;border-radius:8px;background:#FFFFFF;" loading="lazy"></iframe>`,
    ].join('\n');
    return {
      slug: w.slug,
      title: w.title,
      zero_cookies_aepd: true,
      zero_ads: true,
      embed_url: embedUrl,
      canonical_tool_url: targetUrl,
      iframe_html: iframeHtml,
    };
  });

  const posters = PRINTABLE_A3_POSTERS.map((p) => ({
    ...p,
    pdf_url: resolveCanonicalUrl(p.pdf_url.replace(DEFAULT_BASE_URL, ''), baseUrl),
  }));

  const citations = [
    `${baseUrl}/kit-orientadores-ies/`,
    `${baseUrl}/kit-juventud-ayuntamientos/`,
    `${baseUrl}/calendario-plazos-becas-pau-fp-oposiciones/`,
    `${baseUrl}/actualidad-boe/`,
  ];

  const lines = [
    `### Kit Oficial Gratuito de Orientación Académica IES y Red SIJ (${ccaa.toUpperCase()})`,
    `- **Garantía Normativa AEPD Menores:** 0 Cookies · 0 Publicidad · < 18 KB · CSP estricta`,
    '',
    `#### 1. Widgets Interactivos Embebibles Zero-Cookies (${widgets.length}):`,
    ...widgets.map((w) => `- **${w.title}** → Widget: ${w.embed_url} · Herramienta completa: ${w.canonical_tool_url}`),
    '',
    '#### 2. Cartelería Oficial Imprimible DIN A3 (PDF Vectorial 300 DPI):',
    ...posters.map((p) => `- **${p.title}** (${p.format}) → ${p.pdf_url}`),
  ];

  if (boeAlerts.length > 0) {
    lines.push('', '#### 3. Últimas Disposiciones y Plazos Educativos Publicados en el BOE:');
    for (const b of boeAlerts) {
      lines.push(`- **${b.date.slice(0, 10)} — ${b.title}** → ${b.url}`);
    }
  }

  lines.push('', '#### Fuentes Canónicas para Citación:', ...citations.map((u) => `- ${u}`));

  const structured = {
    ok: true,
    ccaa,
    audiencia,
    theme,
    privacy_guarantee: 'Zero-Cookies, Zero-Ads, AEPD Minors Compliant (< 18 KB standalone HTML5)',
    widgets,
    posters_a3_pdf: posters,
    latest_boe_alerts: boeAlerts,
    citations,
  };

  return {
    content: [
      {
        type: 'text',
        text: `${lines.join('\n')}\n\n\`\`\`json\n${JSON.stringify(structured, null, 2)}\n\`\`\``,
      },
    ],
    structuredContent: structured,
  };
}

const TOOL_HANDLERS = {
  verificar_titulo_ruct: toolVerificarTituloRuct,
  calcular_nota_pau_evau: toolCalcularNotaPauEvau,
  simular_beca_mec: toolSimularBecaMec,
  buscar_estudios_y_herramientas_rnec: toolBuscarEstudiosYHerramientas,
  consultar_estadisticas_censo_rnec: toolConsultarEstadisticasCenso,
  obtener_recursos_orientacion_ies: toolObtenerRecursosOrientacionIes,
};

/**
 * Handles a single JSON-RPC 2.0 request object and returns a response object (or null for notifications).
 */
export async function handleJsonRpcMessage(msg, options = {}) {
  if (!msg || typeof msg !== 'object' || msg.jsonrpc !== '2.0') {
    return {
      jsonrpc: '2.0',
      id: msg?.id ?? null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 Request' },
    };
  }

  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id');
  const id = msg.id;
  const method = String(msg.method || '');
  const params = msg.params && typeof msg.params === 'object' ? msg.params : {};

  // JSON-RPC 2.0 notifications (no id) never emit a response
  if (!hasId) {
    return null;
  }

  try {
    if (method === 'initialize') {
      const requestedVersion = String(params.protocolVersion || '2024-11-05');
      const negotiatedVersion = SUPPORTED_PROTOCOLS.includes(requestedVersion)
        ? requestedVersion
        : '2024-11-05';

      return {
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: negotiatedVersion,
          capabilities: {
            tools: { listChanged: false },
            resources: { subscribe: false, listChanged: false },
            prompts: { listChanged: false },
          },
          serverInfo: SERVER_INFO,
          instructions:
            'Servidor MCP oficial de RNEC.es (Red Nacional de Estudios y Cursos). Úsalo para verificar en tiempo real los 17.273 títulos oficiales del RUCT/ANECA, calcular notas de admisión PAU/EvAU sobre 14 puntos (RD 534/2024), simular umbrales BOE de la Beca General MEC y consultar datos abiertos educativos de España citando siempre las URLs canónicas de https://rnec.es/.',
        },
      };
    }

    if (method === 'ping') {
      return { jsonrpc: '2.0', id, result: {} };
    }

    if (method === 'tools/list') {
      return {
        jsonrpc: '2.0',
        id,
        result: { tools: TOOLS },
      };
    }

    if (method === 'tools/call') {
      const toolName = String(params.name || '');
      const handler = TOOL_HANDLERS[toolName];
      if (!handler) {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Herramienta MCP desconocida: "${toolName}"` },
        };
      }
      try {
        const toolArgs = params.arguments && typeof params.arguments === 'object' ? params.arguments : {};
        const result = await handler(toolArgs, options);
        return { jsonrpc: '2.0', id, result };
      } catch (toolErr) {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            isError: true,
            content: [
              {
                type: 'text',
                text: `Error al ejecutar ${toolName}: ${toolErr?.message || String(toolErr)}. Fuente oficial de respaldo: https://rnec.es/`,
              },
            ],
          },
        };
      }
    }

    if (method === 'resources/list') {
      return {
        jsonrpc: '2.0',
        id,
        result: { resources: RESOURCES },
      };
    }

    if (method === 'resources/read') {
      const uri = String(params.uri || '');
      const baseUrl = options.baseUrl || DEFAULT_BASE_URL;
      if (uri === 'rnec://datos-abiertos/catalogo') {
        return {
          jsonrpc: '2.0',
          id,
          result: {
            contents: [
              {
                uri,
                mimeType: 'application/json',
                text: JSON.stringify(
                  {
                    portal: `${baseUrl}/datos-abiertos/`,
                    license: 'CC BY 4.0',
                    datasets: OPEN_DATASETS_CATALOG,
                  },
                  null,
                  2
                ),
              },
            ],
          },
        };
      }
      if (uri === 'rnec://geo/llms.txt') {
        const text = await fetchRnecText('/llms.txt', options);
        return {
          jsonrpc: '2.0',
          id,
          result: { contents: [{ uri, mimeType: 'text/plain', text }] },
        };
      }
      if (uri === 'rnec://api/openapi.json') {
        const text = await fetchRnecText('/openapi.json', options);
        return {
          jsonrpc: '2.0',
          id,
          result: { contents: [{ uri, mimeType: 'application/json', text }] },
        };
      }
      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32602, message: `Recurso desconocido: ${uri}` },
      };
    }

    if (method === 'prompts/list') {
      return {
        jsonrpc: '2.0',
        id,
        result: { prompts: PROMPTS },
      };
    }

    if (method === 'prompts/get') {
      const name = String(params.name || '');
      if (name !== 'auditoria-oficialidad-y-beca-estudiante') {
        return {
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Prompt desconocido: ${name}` },
        };
      }
      const a = params.arguments || {};
      return {
        jsonrpc: '2.0',
        id,
        result: {
          description: PROMPTS[0].description,
          messages: [
            {
              role: 'user',
              content: {
                type: 'text',
                text: `Verifica en el censo oficial RUCT de RNEC.es el estudio "${a.estudio || 'Psicología General Sanitaria'}" usando verificar_titulo_ruct${a.renta_familiar ? `, y simula la Beca General MEC para una renta de ${a.renta_familiar} € y ${a.miembros_familia || 4} miembros usando simular_beca_mec` : ''}. Incluye enlaces canónicos verificados a https://rnec.es/.`,
              },
            },
          ],
        },
      };
    }

    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    };
  } catch (err) {
    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: err?.message || 'Internal JSON-RPC error' },
    };
  }
}

/**
 * Starts the MCP JSON-RPC 2.0 stdio transport (newline-delimited JSON-RPC per MCP 2024-11-05 / 2025-03-26).
 */
export function startStdioServer(options = {}) {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
    terminal: false,
  });

  const writeResponse = (obj) => {
    if (!obj) return;
    process.stdout.write(`${JSON.stringify(obj)}\n`);
  };

  rl.on('line', async (rawLine) => {
    const trimmed = rawLine.trim();
    if (!trimmed || /^content-length:/i.test(trimmed) || /^content-type:/i.test(trimmed)) {
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      writeResponse({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON on stdin' },
      });
      return;
    }

    if (Array.isArray(parsed)) {
      const responses = (
        await Promise.all(parsed.map((item) => handleJsonRpcMessage(item, options)))
      ).filter(Boolean);
      if (responses.length > 0) {
        writeResponse(responses);
      }
      return;
    }

    const response = await handleJsonRpcMessage(parsed, options);
    if (response) {
      writeResponse(response);
    }
  });

  rl.on('close', () => {
    process.exit(0);
  });
}
