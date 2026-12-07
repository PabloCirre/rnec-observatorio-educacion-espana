# Paquetes Oficiales e Integraciones IA (`MCP` & Clientes OpenAPI)

Este directorio aloja conectores e integraciones abiertas sobre la API REST pública (`https://rnec.es/openapi.json`) del Observatorio **RNEC · Red Nacional de Estudios y Cursos** ([`https://rnec.es/datos-abiertos/`](https://rnec.es/datos-abiertos/)):

- **[`@rnec-es/mcp-educacion-espana` (`v1.0.0`)](mcp-educacion-espana/)**: Servidor oficial *Model Context Protocol* (`JSON-RPC 2.0` sobre `stdio`, Node.js `>= 20`, `0` dependencias externas) con 6 herramientas verificadas en vivo (`verificar_titulo_ruct`, `calcular_nota_pau_evau`, `simular_beca_mec`, `buscar_estudios_y_herramientas_rnec`, `consultar_estadisticas_censo_rnec`, `obtener_recursos_orientacion_ies`) para Claude Desktop, Cursor, Windsurf y Google Antigravity.
