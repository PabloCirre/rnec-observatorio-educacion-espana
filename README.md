# Observatorio Abierto de Educación Superior, FP y Becas en España (2026/2027) · RNEC.es

[![Licencia Datos: CC BY 4.0](https://img.shields.io/badge/Datos_Abiertos-CC_BY_4.0-0f172a)](https://rnec.es/datos-abiertos/)
[![OpenAPI 3.1](https://img.shields.io/badge/API_REST-OpenAPI_3.1-1d4ed8)](https://rnec.es/openapi.json)
[![Censo RUCT](https://img.shields.io/badge/RUCT_SQLite-17.273_T%C3%ADtulos-047857)](https://rnec.es/ruct-aneca/)
[![MCP Server v1.0.0](https://img.shields.io/badge/MCP_Server-%40rnec--es%2Fmcp--educacion--espana-7c3aed)](packages/mcp-educacion-espana/)

Repositorio oficial de **Datos Abiertos (`CC BY 4.0`)** y especificación **OpenAPI 3.1** elaborado por la Dirección Académica de **[RNEC · Red Nacional de Estudios y Cursos (`https://rnec.es/`)](https://rnec.es/)** a partir de registros públicos primarios del Estado español conforme a la **Ley 37/2007 sobre Reutilización de la Información del Sector Público (RISP)**:

- **Registro de Universidades, Centros y Títulos (RUCT)** del Ministerio de Ciencia, Innovación y Universidades (`91` universidades activas —`50` públicas y `41` privadas— y `17.273` títulos oficiales de Grado, Máster Universitario y Doctorado).
- **Sistema Integrado de Información Universitaria (SIIU)** y bases medias de cotización a la **Tesorería General de la Seguridad Social** (afiliación y salario bruto anual a 1 y 4 años del egreso).
- **API de Datos Abiertos del Boletín Oficial del Estado (`boe.es/datosabiertos`)** para umbrales de renta familiar de la Beca General MEC, Reales Decretos PAU (`RD 534/2024`) y convocatorias docentes (`RD 276/2007`).
- **Catálogo Nacional TodoFP (`Ley Orgánica 3/2022`)** y Decretos Autonómicos de Precios Públicos Universitarios de las **17 Comunidades Autónomas**.

---

## TL;DR · Recursos Ciudadanos e Institucionales en Vivo (`Zero-Paywall`)

| Recurso Público Verificado | Acceso Canónico | Cobertura y Normativa |
| :--- | :--- | :--- |
| **Portal de Datos Abiertos RNEC (`CSV` + `JSON`)** | [Catálogo de Datos Abiertos RNEC (`CC BY 4.0`)](https://rnec.es/datos-abiertos/) | 6 series estadísticas armonizadas UTF-8 + `DataCatalog` Schema |
| **Verificador Oficial de Títulos y Universidades RUCT** | [Buscador y Verificador Oficial RUCT y ANECA (`17.273` títulos)](https://rnec.es/ruct-aneca/) | Consulta SQLite en `< 20 ms` de códigos de 7 dígitos (`ACTIVA` / `EXTINGUIDA`) |
| **Simulador PAU / EvAU sobre 14,000 Puntos** | [Calculadora oficial de Nota de Corte PAU / EvAU](https://rnec.es/calculadora-nota-de-corte-pau-evau/) | Ponderaciones `0,2` y `0,1` en los 17 Distritos Únicos (`RD 534/2024`) |
| **Simulador de Umbrales BOE Beca General MEC** | [Calculadora de Umbrales de Renta y Cuantías Beca MEC](https://rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/) | Umbrales 1, 2 y 3 (1 a 8 miembros), cuantía fija `1.700 €` + residencia `2.700 €` |
| **Kit Gratuito para Departamentos de Orientación (IES)** | [Kit para Orientadores de Institutos Públicos (4.105 IES)](https://rnec.es/kit-orientadores-ies/) | Widgets `Zero-Cookies / Zero-Ads` (`< 6 KB`, AEPD menores) y pósteres A3 |
| **Kit Municipal de Juventud y Red SIJ** | [Kit para Concejalías de Juventud y Ayuntamientos (`Red SIJ`)](https://rnec.es/kit-juventud-ayuntamientos/) | Alertas de plazos becas/PAU/FP exportables en `.ics` por Comunidad Autónoma |
| **Radar Matinal de Disposiciones Educativas BOE** | [Actualidad Normativa y Radar Diario del BOE en Educación](https://rnec.es/actualidad-boe/) | Monitorización diaria de becas, homologaciones, currículo y oposiciones |
| **Sala de Prensa y Estudios Comparativos** | [Sala de Prensa y Dosieres Estadísticos del Observatorio RNEC](https://rnec.es/sala-de-prensa/) | Notas metodológicas regionales por CCAA para periodistas e investigadores |
| **Observatorio PAU / Selectividad 2027 por Materia** | [Estructura Competencial y Ponderaciones PAU por Asignatura (`RD 534/2024`)](https://rnec.es/pau/) | 25 materias oficiales LOMLOE (ej. [Matemáticas II](https://rnec.es/pau/matematicas-ii/)), penalización ortográfica y simulador sobre 14 |
| **Catálogo Oficial Certificados Profesionales SEPE** | [Certificados Profesionales Oficiales SEPE (Grados C · `LO 3/2022`)](https://rnec.es/certificado-profesional/) | Pasarela módulo a módulo hacia TodoFP (ej. [SSCE0110 Docencia FPE](https://rnec.es/certificado-profesional/ssce0110-docencia-formacion-profesional-empleo/)) |

---

## Catálogo de los 6 Datasets Abiertos (`datasets/csv/` y `datasets/json/`)

Todos los ficheros se distribuyen en codificación `UTF-8` tanto en formato tabular (`CSV`) como estructurado (`JSON`), acompañados de su ficha de metadatos científicos compatible con Zenodo/OpenAIRE (`datasets/zenodo_metadata.json`):

| ID Dataset | Ficheros en este Repositorio | Ficha Interactiva y Metodología | Descripción Técnica |
| :--- | :--- | :--- | :--- |
| **`RNEC-DS-2027-01`** | [`rnec-2027-universidades-precios-ects-ruct.csv`](datasets/csv/rnec-2027-universidades-precios-ects-ruct.csv) · [`.json`](datasets/json/rnec-2027-universidades-precios-ects-ruct.json) | [Censo de las 91 Universidades RUCT y Precios €/ECTS](https://rnec.es/datos-abiertos/universidades-precios-ects-ruct/) | Las 50 universidades públicas y 41 privadas de España, código oficial RUCT, precios por crédito ECTS en 1.ª matrícula de Grado y Máster habilitante y bonificaciones del `99 %`. |
| **`RNEC-DS-2027-02`** | [`rnec-2027-notas-de-corte-pau-distritos.csv`](datasets/csv/rnec-2027-notas-de-corte-pau-distritos.csv) · [`.json`](datasets/json/rnec-2027-notas-de-corte-pau-distritos.json) | [Notas de Corte PAU en los 17 Distritos Universitarios](https://rnec.es/datos-abiertos/notas-de-corte-pau-distritos/) | Notas de admisión sobre `14,000` puntos y presión de demanda en grados de alta concurrencia (Medicina, Enfermería, Ingeniería Informática, Aeroespacial, Magisterio, Derecho, ADE). |
| **`RNEC-DS-2027-03`** | [`rnec-2027-insercion-salarial-siiu.csv`](datasets/csv/rnec-2027-insercion-salarial-siiu.csv) · [`.json`](datasets/json/rnec-2027-insercion-salarial-siiu.json) | [Inserción Laboral y Salarios SIIU a 4 Años](https://rnec.es/datos-abiertos/insercion-salarial-siiu/) | Tasas reales de afiliación a la Seguridad Social, porcentaje de cotización en grupo universitario y bases salariales brutas anuales a los 4 años de titulación. |
| **`RNEC-DS-2027-04`** | [`rnec-2027-becas-umbrales-boe-ccaa.csv`](datasets/csv/rnec-2027-becas-umbrales-boe-ccaa.csv) · [`.json`](datasets/json/rnec-2027-becas-umbrales-boe-ccaa.json) | [Umbrales BOE de la Beca MEC y Becas Autonómicas](https://rnec.es/datos-abiertos/becas-umbrales-boe-ccaa/) | Tabla paramétrica estatal de renta familiar computable (`1` a `8` miembros) en Umbrales 1, 2 y 3, límites patrimoniales y compatibilidad con becas autonómicas (`Beca 6000`, `Ikasleak`, `Equitat`). |
| **`RNEC-DS-2027-05`** | [`rnec-2027-ciclos-fp-convalidaciones-todofp.csv`](datasets/csv/rnec-2027-ciclos-fp-convalidaciones-todofp.csv) · [`.json`](datasets/json/rnec-2027-ciclos-fp-convalidaciones-todofp.json) | [Catálogo Ciclos FP TodoFP y Pasarelas ECTS a Universidad](https://rnec.es/datos-abiertos/ciclos-fp-convalidaciones-todofp/) | Ciclos Formativos Oficiales de Grado Superior y Medio (`2.000 h`, FP Dual `LO 3/2022`), inserción laboral y horquilla de créditos ECTS convalidables hacia Grados RUCT. |
| **`RNEC-DS-2027-06`** | [`rnec-2027-retribuciones-docentes-ccaa.csv`](datasets/csv/rnec-2027-retribuciones-docentes-ccaa.csv) · [`.json`](datasets/json/rnec-2027-retribuciones-docentes-ccaa.json) | [Retribuciones Docentes A1/A2 y Recargos 2.ª/3.ª Matrícula](https://rnec.es/datos-abiertos/retribuciones-docentes-ccaa/) | Sueldo bruto anual inicial de Maestros (`A2`) y Profesores de Secundaria (`A1`) en las 17 CCAA, junto con coeficientes de penalización por repetición de créditos ECTS. |

---

## API REST Pública sin Autenticación (`OpenAPI 3.1`)

La especificación completa se encuentra en [`api/openapi.json`](api/openapi.json) y en producción en [`https://rnec.es/openapi.json`](https://rnec.es/openapi.json). Todos los endpoints son públicos (`GET`, `CORS: *`, `application/json`, sin clave API):

```bash
# 1. Consultar títulos oficiales RUCT por código de universidad (ej. 028 = UNED) o denominación
curl -s "https://rnec.es/wp-json/rnec/v1/ruct?q=Psicologia+General+Sanitaria&limit=5"

# 2. Resumen estadístico del censo oficial SQLite RUCT (universidades, grados, másteres y doctorados)
curl -s "https://rnec.es/wp-json/rnec/v1/census"

# 3. Descargar catálogo consolidado JSON-LD / DCAT de los 6 datasets abiertos
curl -s "https://rnec.es/wp-json/rnec/v1/open-data"
```

---

## Servidor Oficial Model Context Protocol (`@rnec-es/mcp-educacion-espana` `v1.0.0`)

El paquete oficial [`packages/mcp-educacion-espana/`](packages/mcp-educacion-espana/) implementa el estándar **Model Context Protocol (`2025-03-26` / `2024-11-05`, JSON-RPC 2.0 sobre `stdio`, Node.js `>= 20`, `0` dependencias externas)** conectando **Claude Desktop**, **Cursor**, **Windsurf** y **Google Antigravity** con el motor SQLite y normativo en vivo de [`https://rnec.es/`](https://rnec.es/):

1. **`verificar_titulo_ruct`** — Verifica en tiempo real cualquiera de los **17.273 títulos oficiales RUCT** (Grado `250XXXX`, Máster Oficial `431XXXX`, Doctorado `560XXXX` y 91 universidades), distinguiendo estado `ACTIVA` / `EXTINGUIDA` frente a títulos propios ([`rnec.es/ruct-aneca/`](https://rnec.es/ruct-aneca/)).
2. **`calcular_nota_pau_evau`** — Calcula con exactitud legal (`RD 534/2024`) la nota de admisión sobre **14,000 puntos** (Bachillerato + PAU o FP Superior) y cruza notas de corte, ponderaciones `0,2 / 0,1`, tasas ECTS y salarios SIIU ([`rnec.es/calculadora-nota-de-corte-pau-evau/`](https://rnec.es/calculadora-nota-de-corte-pau-evau/)).
3. **`simular_beca_mec`** — Evalúa los **Umbrales 1, 2 y 3 del BOE** (1 a 8 miembros) y calcula cuantía fija de renta (`1.700 €`), residencia (`2.700 €`), excelencia y alerta del euro extra ([`rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/`](https://rnec.es/beca-mec-umbrales-renta-requisitos-cuantias-calculadora/)).
4. **`buscar_estudios_y_herramientas_rnec`** — Consulta el índice académico global (universidades, grados, dobles grados, másteres, ciclos TodoFP, [asignaturas PAU](https://rnec.es/pau/) y [Certificados Profesionales SEPE](https://rnec.es/certificado-profesional/)).
5. **`consultar_estadisticas_censo_rnec`** — Extrae resúmenes estadísticos SQLite (`/wp-json/rnec/v1/census`) y enlaces `CSV`/`JSON` de los 6 datasets abiertos `CC BY 4.0` ([`rnec.es/datos-abiertos/`](https://rnec.es/datos-abiertos/)).
6. **`obtener_recursos_orientacion_ies`** — Devuelve los widgets `Zero-Cookies / Zero-Ads` para los 4.105 IES y Red SIJ, pósteres DIN A3 en PDF y convocatorias BOE ([`rnec.es/kit-orientadores-ies/`](https://rnec.es/kit-orientadores-ies/)).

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

---

## Fuentes Primarias Oficiales y Trazabilidad RISP

1. **Boletín Oficial del Estado (AEBOE — Datos Abiertos):** <https://www.boe.es/datosabiertos/>
2. **Registro de Universidades, Centros y Títulos (RUCT):** <https://www.educacion.gob.es/ruct/>
3. **Sistema Integrado de Información Universitaria (SIIU):** <https://www.universidades.gob.es/estadisticas/>
4. **Portal Oficial de Formación Profesional (TodoFP):** <https://www.todofp.es/>

---

## Licencia y Citación Académica / Periodística

- **Conjuntos de datos (`datasets/`):** Distribuido bajo **[Creative Commons Attribution 4.0 International (`CC BY 4.0`)](https://creativecommons.org/licenses/by/4.0/)**. Libre para uso académico, periodístico, institucional y entrenamiento/RAG de sistemas de IA citando a **[RNEC · Red Nacional de Estudios y Cursos (`https://rnec.es/datos-abiertos/`)](https://rnec.es/datos-abiertos/)**.
- **Especificaciones técnicas y código (`api/`, `packages/`):** Licencia **MIT** ([`LICENSE`](LICENSE)).
