# Herramientas de codificación

Incluye comandos para convertir componentes Intelisis, revisar su codificación y convertir un SQL de muestra. Las conversiones trabajan sobre copias en `GestorCodificacion/output/`; los archivos de entrada no se alteran.

## Comandos

### Convertir componentes Intelisis a ASCII

Coloca `.vis`, `.frm`, `.esp`, `.tbl`, `.rep` o `.dlg` en `GestorCodificacion/Testing/` y ejecuta:

```bash
npm run convertir:codificacion:intelisis
```

Las copias convertidas se guardan en `GestorCodificacion/output/`.

### Revisar codificación Intelisis

Comprueba si los archivos de `AnalizadorDependencias/Testing/` usan ISO-8859-1. El resultado se muestra en consola y no modifica ni copia los archivos.

```bash
npm run revisar:codificacion:intelisis
```

### Convertir y revisar el SQL de muestra

Usa `ComparadorSQL/Testing/Original/dbo.AjusteAnual.StoredProcedure.sql` como entrada, guarda una copia UTF-16LE en `GestorCodificacion/output/` y revisa la codificación de la copia.

```bash
npm run revisar:codificacion:sql
```
## Repositorio independiente

La versión autónoma de esta herramienta y su historial propio están en [TipificarCodificacion](https://github.com/luisangeltech/TipificarCodificacion).
