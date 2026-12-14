# Extractor de listas Intelisis

Recorre componentes compatibles y registra sus listas de configuración y campos relevantes en un reporte.

## Uso

Coloca los archivos `.frm`, `.rep`, `.tbl` o `.vis` en `AnalizadorDependencias/Testing/` y ejecuta desde la raíz:

```bash
npm run extraer:listas
```

El resultado se agrega a `ExtractorListasIntelisis/output/reporte.txt`. La herramienta solo lee los componentes de entrada.
## Repositorio independiente

La versión autónoma de esta herramienta y su historial propio están en [ListToArray](https://github.com/luisangeltech/ListToArray).
