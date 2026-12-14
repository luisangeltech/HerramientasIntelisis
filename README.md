# Herramientas para Intelisis

Colección de utilidades de línea de comandos para analizar y transformar componentes de Intelisis y scripts SQL. Los comandos se ejecutan desde esta carpeta y usan las rutas de entrada y salida indicadas en cada sección.

## Requisitos

- Node.js y npm.
- Dependencias instaladas con `npm install`.
- Archivos de entrada colocados en las carpetas indicadas. Las rutas están configuradas dentro de cada herramienta.

## Comandos

| Comando | Función | Entrada | Resultado |
| --- | --- | --- | --- |
| `npm run analizar:dependencias` | Analiza referencias SQL e Intelisis en componentes y genera reportes `RO-*.txt`. | `AnalizadorDependencias/Testing/` (`.frm`, `.tbl`, `.vis`, `.dlg`, `.rep`) | `AnalizadorDependencias/Reportes/` |
| `npm run editar:campos` | Aplica cambios predefinidos a campos de formularios y registra los archivos procesados. | `EditorCamposIntelisis/Testing/` (`.frm`) | Modifica los formularios y agrega entradas a `EditorCamposIntelisis/Reporte.txt`. |
| `npm run comparar:sql` | Compara scripts SQL del mismo nombre en dos carpetas. Ignora diferencias de `WITH (NOLOCK)` y `WITH (ROWLOCK)`. | `ComparadorSQL/Data/` y `ComparadorSQL/Data2/` (`.sql`) | `ComparadorSQL/Report.txt` |
| `npm run formatear:intelisis` | Normaliza la indentación de componentes Intelisis. | `FormateadorIntelisis/Testing/` (`.vis`, `.frm`, `.esp`, `.tbl`, `.rep`, `.dlg`) | Sobrescribe los archivos de entrada. |
| `npm run convertir:listas-br` | Convierte listas separadas por `<BR>` a la estructura de lista por campo de Intelisis. | `ConvertidorListasBR/Testing/` (`.vis`, `.tbl`) | Actualiza los archivos de entrada compatibles. |
| `npm run extraer:listas` | Extrae listas y campos de configuración de componentes Intelisis. | `AnalizadorDependencias/Testing/` (`.frm`, `.rep`, `.tbl`, `.vis`) | Agrega resultados a `ExtractorListasIntelisis/Reporte.txt`. |
| `npm run revisar:codificacion:intelisis` | Muestra los componentes Intelisis cuya codificación detectada no es ISO-8859-1. | `AnalizadorDependencias/Testing/` | Reporta discrepancias en la consola; no convierte archivos. |
| `npm run convertir:codificacion:intelisis` | Convierte componentes Intelisis de una carpeta a ASCII. | `GestorCodificacion/Testing/` (`.vis`, `.frm`, `.esp`, `.tbl`, `.rep`, `.dlg`) | Sobrescribe los archivos convertidos y muestra la codificación antes y después. |
| `npm run revisar:codificacion:sql` | Convierte el SQL de muestra a UTF-16LE y revisa los `.sql` de la carpeta. | Archivo configurado y `ComparadorSQL/Data/` | Sobrescribe el archivo de muestra y reporta discrepancias en la consola. |
| `npm run limpiar:archivos` | Limpia políticas y comentarios SQL y normaliza espacios de componentes Intelisis. | `LimpiadorIntelisisSQL/Testing/` (`.sql`, `.vis`, `.frm`, `.esp`, `.tbl`, `.rep`, `.dlg`) | Archivos limpios en `LimpiadorIntelisisSQL/Data/`; no modifica la entrada. |

> **Precaución:** `editar:campos`, `formatear:intelisis`, `convertir:listas-br` y `convertir:codificacion:intelisis` pueden modificar los archivos de entrada. Conserva una copia antes de ejecutarlos.

## Uso

```bash
npm install
npm run analizar:dependencias
```

Sustituye el último comando por el de la herramienta que necesites. Los directorios `Testing`, `Data` y `Data2` son rutas de trabajo específicas de cada utilidad; revisa la tabla antes de copiar archivos. Algunas rutas se definen directamente en los scripts y no son argumentos de línea de comandos.

## Pruebas automatizadas

Las pruebas usan el ejecutor integrado de Node.js y siguen el patrón `*.test.js`.

```bash
npm test
```

## Organización

- `shared/files/`: lectura y escritura de archivos, detección de codificación, extensiones comunes y procesamiento por lotes.
- `shared/intelisis/`: parseo, formato, extracción de campos y referencias de componentes Intelisis.
- `shared/sql/`: limpieza y extracción de referencias SQL.
- `shared/utils/`: utilidades generales, incluido el manejo común de errores de los comandos.
- Las demás carpetas contienen herramientas independientes y sus carpetas de trabajo o reportes.

Las funciones compartidas se pueden importar desde `shared/index.js` o directamente desde su módulo. Por ejemplo:

```js
const { processDirectory } = require('../shared/files/batch')
const { INTELISIS_COMPONENT_EXTENSIONS } = require('../shared/files/extensions')
```

## Compatibilidad de comandos anteriores

Se conservan los comandos usados anteriormente como alias: `desglouser`, `editor`, `compare`, `formatq`, `list-br`, `list-array`, `tipificar:intls`, `tipificar:sql`, `tipificar:check` y `transformato`. Las carpetas de herramientas ahora usan nombres descriptivos; las rutas antiguas ya no están disponibles.
