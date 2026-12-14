# Herramientas para Intelisis

Colección de utilidades de línea de comandos para analizar y transformar componentes de Intelisis y scripts SQL. Los comandos se ejecutan desde esta carpeta y usan las rutas de entrada y salida indicadas en cada sección.

Este repositorio reúne la colección ejecutable y funciona como portafolio. Cada herramienta también tiene un repositorio independiente con su propio historial y una edición ejecutable autónoma. Los historiales se mantienen separados: no se reescriben ni se combinan.

## Proyectos e historia

| Herramienta | Repositorio independiente e historial |
| --- | --- |
| Analizador de dependencias | [Desglouser](https://github.com/luisangeltech/Desglouser) |
| Comparador SQL | [FilesCompare](https://github.com/luisangeltech/FilesCompare) |
| Conversor de listas `<BR>` | [listBrToField](https://github.com/luisangeltech/listBrToField) |
| Editor de campos | [EditorDeCampos](https://github.com/luisangeltech/EditorDeCampos) |
| Extractor de listas | [ListToArray](https://github.com/luisangeltech/ListToArray) |
| Formateador Intelisis | [FormatQ](https://github.com/luisangeltech/FormatQ) |
| Gestor de codificación | [TipificarCodificacion](https://github.com/luisangeltech/TipificarCodificacion) |
| Limpiador Intelisis y SQL | [Transformato](https://github.com/luisangeltech/Transformato) |

Puedes clonar la colección para ejecutar todas las herramientas desde un mismo lugar, o clonar cualquiera de los repositorios independientes para ejecutar solo esa herramienta. En ambos casos, las entradas de ejemplo se conservan y los resultados se escriben en carpetas `output/`.

## Requisitos

- Node.js y npm.
- Dependencias instaladas con `npm install`.
- Archivos de entrada colocados en las carpetas indicadas. Las rutas están configuradas dentro de cada herramienta.

## Comandos

| Comando | Función | Entrada | Resultado |
| --- | --- | --- | --- |
| `npm run analizar:dependencias` | Analiza referencias SQL e Intelisis. | `AnalizadorDependencias/Testing/` | Reportes `reporte-*.txt` en `AnalizadorDependencias/output/`. |
| `npm run editar:campos` | Aplica los cambios de campos configurados a formularios. | `EditorCamposIntelisis/Testing/` (`.frm`) | Copias editadas y `reporte.txt` en `EditorCamposIntelisis/output/`. |
| `npm run comparar:sql` | Compara scripts del mismo nombre e ignora diferencias de `WITH (NOLOCK)` y `WITH (ROWLOCK)`. | `ComparadorSQL/Testing/Original/` y `ComparadorSQL/Testing/Comparison/` | `ComparadorSQL/output/reporte.txt`. |
| `npm run formatear:intelisis` | Normaliza la indentación de componentes Intelisis. | `FormateadorIntelisis/Testing/` | Copias formateadas en `FormateadorIntelisis/output/`. |
| `npm run convertir:listas-br` | Convierte listas separadas por `<BR>` al formato de lista de Intelisis. | `ConvertidorListasBR/Testing/` (`.vis`, `.tbl`) | Copias convertidas y `reporte.txt` en `ConvertidorListasBR/output/`. |
| `npm run extraer:listas` | Extrae listas y campos de configuración. | `AnalizadorDependencias/Testing/` | `ExtractorListasIntelisis/output/reporte.txt`. |
| `npm run revisar:codificacion:intelisis` | Reporta componentes que no usan ISO-8859-1. | `AnalizadorDependencias/Testing/` | Discrepancias en la consola; no convierte archivos. |
| `npm run convertir:codificacion:intelisis` | Convierte componentes Intelisis a ASCII. | `GestorCodificacion/Testing/` | Copias convertidas en `GestorCodificacion/output/`. |
| `npm run revisar:codificacion:sql` | Convierte a UTF-16LE una copia del SQL de muestra y revisa su codificación. | `ComparadorSQL/Testing/Original/` | Copia convertida en `GestorCodificacion/output/`. |
| `npm run limpiar:archivos` | Limpia políticas y comentarios SQL y normaliza espacios de componentes. | `LimpiadorIntelisisSQL/Testing/` | Archivos procesados en `LimpiadorIntelisisSQL/output/`. |

Todas las herramientas leen desde `Testing/` y conservan esos archivos sin cambios. Los archivos procesados y los reportes se guardan en `output/`, manteniendo el nombre base y la extensión del archivo de entrada cuando se genera una copia.

## Guías por herramienta

- [Analizador de dependencias](AnalizadorDependencias/README.md)
- [Comparador SQL](ComparadorSQL/README.md)
- [Conversor de listas `<BR>`](ConvertidorListasBR/README.md)
- [Editor de campos](EditorCamposIntelisis/README.md)
- [Extractor de listas](ExtractorListasIntelisis/README.md)
- [Formateador Intelisis](FormateadorIntelisis/README.md)
- [Herramientas de codificación](GestorCodificacion/README.md)
- [Limpiador Intelisis y SQL](LimpiadorIntelisisSQL/README.md)

## Uso

```bash
npm install
npm run analizar:dependencias
```

Sustituye el último comando por el de la herramienta que necesites. En el comparador SQL, `Testing/Original/` y `Testing/Comparison/` contienen las dos versiones de entrada. Algunas rutas se definen directamente en los scripts y no son argumentos de línea de comandos.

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
