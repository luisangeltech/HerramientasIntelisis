# Analizador de dependencias Intelisis

Examina componentes Intelisis para localizar referencias a otros objetos Intelisis y a objetos SQL, como tablas, vistas, procedimientos y funciones. Genera un reporte por archivo.

## Uso

Desde la raíz del repositorio, coloca los archivos `.frm`, `.tbl`, `.vis`, `.dlg` o `.rep` en `AnalizadorDependencias/Testing/` y ejecuta:

```bash
npm run analizar:dependencias
```

Los reportes se guardan en `AnalizadorDependencias/Reportes/`. El punto de entrada es `index.js`; la lógica de análisis está en `dependencyAnalyzer.js` y las funciones comunes se encuentran en `shared/`.
