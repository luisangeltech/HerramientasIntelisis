const path = require('path')
const { CAMPOS_FRM, CAMPOS_TBL, CAMPOS_VIS_Y_REP } = require('../shared/intelisis/constants')
const { readFileAutoEncoding } = require('../shared/files/encoding')
const { appendFile } = require('../shared/files/fileManager')
const { stripIntelisisComments } = require('../shared/intelisis/formatter')
const { parseIntelisisToObject, mergeContinueFieldsInText } = require('../shared/intelisis/parser')

const EXTENSION_CONFIG = {
  '.frm': { rootComponent: 'Forma', fields: CAMPOS_FRM },
  '.tbl': { rootComponent: 'Tabla', fields: CAMPOS_TBL },
  '.vis': { rootComponent: 'Vista', fields: CAMPOS_VIS_Y_REP },
  '.rep': { rootComponent: 'Reportes', fields: CAMPOS_VIS_Y_REP },
}

const DEFAULT_REPORT_PATH = path.join(__dirname, 'Reporte.txt')

/**
 * Interpreta el valor de un campo de lista según su tipo en Intelisis.
 * @param {string} field
 * @param {string[]} fields
 * @param {string} componentName
 * @param {Record<string, Record<string, string>>} parsedObj
 * @param {string} reportPath
 * @returns {string[] | undefined}
 */
function extractListFieldValues(field, fields, componentName, parsedObj, reportPath) {
  const content = parsedObj[componentName][field]

  switch (content) {
    case '(Lista)': {
      const subSection = `${componentName}.${field}`
      appendFile(reportPath, `\n[${subSection}]\n`)
      return parsedObj[subSection] ? Object.keys(parsedObj[subSection]) : undefined
    }
    case 'Lista':
    case '(Variables)': {
      extractComponentLists(fields, content, parsedObj, reportPath)
      return undefined
    }
    default: {
      if (content !== undefined && !/\(Todos\)|Seleccionar|Cerrar/i.test(content)) {
        return content.split('<BR>')
      }
      return undefined
    }
  }
}

/**
 * Extrae la sección de totalizadores si el componente raíz tiene `Totalizadores=S`.
 * @param {string[]} fields
 * @param {string} componentName
 * @param {Record<string, Record<string, string>>} parsedObj
 * @param {string} reportPath
 */
function extractTotalizerSection(fields, componentName, parsedObj, reportPath) {
  if (parsedObj[componentName].Totalizadores === 'S') {
    appendFile(reportPath, `\n[${componentName}.Totalizadores]\n`)
    extractComponentLists(fields, '(Carpeta Totalizadores)', parsedObj, reportPath)
  }
}

/**
 * Recorre los campos relevantes de un componente y vuelca las listas extraídas en `reportPath`.
 * @param {string[]} fields
 * @param {string} componentName
 * @param {Record<string, Record<string, string>>} parsedObj
 * @param {string} reportPath
 */
function extractComponentLists(fields, componentName, parsedObj, reportPath) {
  appendFile(reportPath, `[${componentName}]\n`)
  const componentData = parsedObj[componentName]
  if (!componentData) return

  const firstComponentKey = Object.keys(parsedObj)[0]

  for (const field of fields) {
    if (!componentData[field]) continue

    appendFile(reportPath, `${field}=${componentData[field]}\n`)

    if (componentName === firstComponentKey) {
      extractTotalizerSection(fields, componentName, parsedObj, reportPath)
    }

    const listValues = extractListFieldValues(field, fields, componentName, parsedObj, reportPath)
    if (!listValues) continue

    appendFile(reportPath, `Lista: ${listValues}\n\n`)

    if (field === 'ListaCarpetas') {
      for (const folderItem of listValues) {
        if (parsedObj[folderItem]) {
          extractComponentLists(fields, folderItem, parsedObj, reportPath)
        }
      }
    }
  }
}

/**
 * Extrae las listas de configuración de un archivo Intelisis y las registra en `Reporte.txt`.
 * @param {string} filePath
 * @param {string} [reportPath=DEFAULT_REPORT_PATH]
 */
function extractListsFromFile(filePath, reportPath = DEFAULT_REPORT_PATH) {
  const ext = path.extname(filePath).toLowerCase()
  const config = EXTENSION_CONFIG[ext]

  if (!config) {
    console.log(`Extension no valida: ${ext}`)
    return
  }

  const rawContent = `${readFileAutoEncoding(filePath)}\n[`
  const normalized = `${stripIntelisisComments(mergeContinueFieldsInText(rawContent)).replace(/&/g, '')}\n[`
  const parsedObj = parseIntelisisToObject(normalized)

  extractComponentLists(config.fields, config.rootComponent, parsedObj, reportPath)
}

module.exports = {
  extractListsFromFile,
}
