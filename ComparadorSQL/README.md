# Comparador de scripts SQL

Compara archivos SQL con el mismo nombre en dos carpetas. Antes de comparar, ignora las diferencias de `WITH (NOLOCK)` y `WITH (ROWLOCK)`.

## Uso

Coloca los scripts `.sql` de referencia en `ComparadorSQL/Testing/Original/` y la otra versión en `ComparadorSQL/Testing/Comparison/`. Ejecuta desde la raíz:

```bash
npm run comparar:sql
```

El reporte se guarda en `ComparadorSQL/output/reporte.txt`. Las dos carpetas de entrada permanecen intactas.
## Repositorio independiente

La versión autónoma de esta herramienta y su historial propio están en [FilesCompare](https://github.com/luisangeltech/FilesCompare).
