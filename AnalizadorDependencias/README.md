# Analizador de dependencias Intelisis

Examina componentes Intelisis para localizar referencias a otros objetos Intelisis y a objetos SQL, como tablas, vistas, procedimientos y funciones. Genera un reporte por archivo.

## Uso

Desde la raíz del repositorio, coloca los archivos `.frm`, `.tbl`, `.vis`, `.dlg` o `.rep` en `AnalizadorDependencias/Testing/` y ejecuta:

```bash
npm run analizar:dependencias
```

Los reportes `reporte-*.txt` se guardan en `AnalizadorDependencias/output/`. La herramienta lee las entradas sin modificarlas. El punto de entrada es `index.js`; la lógica de análisis está en `dependencyAnalyzer.js` y las funciones comunes se encuentran en `shared/`.
## Repositorio independiente

La versión autónoma de esta herramienta y su historial propio están en [Desglouser](https://github.com/luisangeltech/Desglouser).
