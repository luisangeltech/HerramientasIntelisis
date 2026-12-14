const path = require('path')
const { CAMPOS_CONSECUTIVOS } = require('../shared/intelisis/constants')
const { readFileAutoEncoding } = require('../shared/files/encoding')
const { writeFile } = require('../shared/files/fileManager')
const { stripIntelisisComments } = require('../shared/intelisis/formatter')
const { parseIntelisisToObject, mergeContinueFieldsInObject } = require('../shared/intelisis/parser')
const { filterObjectFields } = require('../shared/intelisis/components')
const { extractIntelisisReferences, extractActionReference } = require('../shared/intelisis/references')
const { removeSqlComments } = require('../shared/sql/cleaner')
const { extractSqlReferences } = require('../shared/sql/references')
const { uniqueArray, pickTruthy, removeEmptyObjects } = require('../shared/utils/collections')

const SQL_SECTIONS = [
  { key: 'fn', label: 'Funciones:' },
  { key: 'sp', label: 'Procedimientos Almacenados:' },
  { key: 'tb', label: 'Tablas:' },
]

const INTLS_SECTIONS = [
  { key: 'dlg', label: 'Dialogos:' },
  { key: 'frm', label: 'Formas:' },
  { key: 'plugin', label: 'Plug ins:' },
  { key: 'rep', label: 'Reportes:' },
  { key: 'tbl', label: 'Tablas:' },
  { key: 'variables', label: 'Variables:' },
]

/**
 * Extrae referencias Intelisis y SQL presentes en el contenido de un campo.
 * @param {string} text
 * @returns {{ objIntls?: Record<string, string>, objSQL?: Record<string, string> } | undefined}
 */
function extractFieldDependencies(text) {
  const result = pickTruthy({
    objIntls: extractIntelisisReferences(text),
    objSQL: extractSqlReferences(text),
  })
  return Object.keys(result).length > 0 ? result : undefined
}

/**
 * Limpia campos auxiliares de acción después de extraer sus dependencias.
 * @param {Record<string, any>} componentObj
 * @param {string} field
 */
function cleanupActionFields(componentObj, field) {
  delete componentObj.TipoAccion

  if (typeof componentObj[field] === 'string') {
    delete componentObj[field]
  }

  if (
    typeof componentObj.ClaveAccion === 'string' &&
    !/Formas|Reportes|Dialogos/i.test(componentObj.ClaveAccion)
  ) {
    delete componentObj.ClaveAccion
  }
}

/**
 * Agrupa todas las dependencias encontradas por categoría (SQL e Intelisis) sin duplicados.
 * @param {Record<string, Record<string, any>>} detailObj
 * @returns {{ 'Relacion De Objs': Record<string, string>, Detalle: Record<string, any> }}
 */
function aggregateDependencies(detailObj) {
  removeEmptyObjects(detailObj)

  const buckets = {}
  const allSections = [...SQL_SECTIONS, ...INTLS_SECTIONS]
  for (const { key } of allSections) {
    buckets[key] = []
  }

  for (const comp of Object.values(detailObj)) {
    for (const field of Object.values(comp)) {
      if (field.objSQL) {
        for (const { key } of SQL_SECTIONS) {
          if (field.objSQL[key]) buckets[key].push(field.objSQL[key])
        }
      }
      if (field.objIntls) {
        for (const { key } of INTLS_SECTIONS) {
          if (field.objIntls[key]) buckets[key].push(field.objIntls[key])
        }
      }
    }
  }

  const summary = {}
  for (const { key } of allSections) {
    if (buckets[key].length > 0) {
      summary[key] = uniqueArray(buckets[key].join(',').split(',')).join(',')
    }
  }

  return {
    'Relacion De Objs': summary,
    Detalle: detailObj,
  }
}

/**
 * Construye el texto formateado de secciones SQL o Intelisis para el reporte.
 * @param {Record<string, string>} summary
 * @param {string} groupTitle
 * @param {{ key: string, label: string }[]} sections
 * @returns {string}
 */
function formatReportGroup(summary, groupTitle, sections) {
  const activeSections = sections.filter(({ key }) => Boolean(summary[key]))
  if (activeSections.length === 0) return ''

  const lines = [
    '',
    '-------------------------------------------------------',
    `--> ${groupTitle}`,
  ]

  for (const { key, label } of activeSections) {
    lines.push(
      '-------------------------------------------------------',
      label,
      '-------------------------------------------------------',
      summary[key].replace(/,/g, '\n'),
      ''
    )
  }

  return lines.join('\n')
}

/**
 * Genera el archivo de reporte `RO-<nombre>_<ext>.txt` si existen dependencias detectadas.
 * @param {Record<string, string>} summary
 * @param {string} reportFileName
 * @param {string} reportsDir
 */
function writeDependencyReport(summary, reportFileName, reportsDir) {
  const sqlSection = formatReportGroup(summary, 'SQL', SQL_SECTIONS)
  const intlsSection = formatReportGroup(summary, 'INTELISIS', INTLS_SECTIONS)
  if (!sqlSection && !intlsSection) return

  const header = [
    '-------------------------------------------------------',
    `--> TITULO: ${reportFileName}`,
    '-------------------------------------------------------',
    '',
    'OBJETOS CONTENIDOS',
  ].join('\n')

  const reportContent = `${header}\n${sqlSection}${intlsSection}`
  writeFile(path.join(reportsDir, reportFileName), reportContent)
}

/**
 * Genera el nombre de reporte `RO-<Archivo>_<ext>.txt` a partir de la ruta origen.
 * @param {string} filePath
 * @returns {string}
 */
function buildReportFileName(filePath) {
  const base = path.basename(filePath).replace(/\.(?=\w{3}$)/, '_')
  return `RO-${base}.txt`
}

/**
 * Desglosa un objeto Intelisis ya parseado en dependencias SQL/Intelisis y genera su reporte.
 * @param {Record<string, Record<string, string>>} parsedObj
 * @param {string} filePath
 * @param {string} reportsDir
 */
function analyzeObjectDependencies(parsedObj, filePath, reportsDir) {
  const cloned = JSON.parse(JSON.stringify(parsedObj))
  filterObjectFields(CAMPOS_CONSECUTIVOS, cloned)

  for (const compName of Object.keys(cloned)) {
    for (const fieldName of Object.keys(cloned[compName])) {
      const fieldValue = cloned[compName][fieldName]
      if (!fieldValue) continue

      const deps = extractFieldDependencies(fieldValue)
      if (deps) {
        cloned[compName][fieldName] = deps
      }

      const actionRef = extractActionReference(cloned, compName, fieldName)
      if (actionRef) {
        cloned[compName].ClaveAccion = actionRef
      }

      cleanupActionFields(cloned[compName], fieldName)
    }
  }

  const analysis = aggregateDependencies(cloned)
  writeDependencyReport(analysis['Relacion De Objs'], buildReportFileName(filePath), reportsDir)
  return analysis
}

/**
 * Analiza un archivo Intelisis completo, resolviendo campos `<CONTINUA>` y extrayendo sus dependencias.
 * @param {string} filePath - Ruta del archivo Intelisis.
 * @param {string} [reportsDir='Reportes'] - Carpeta destino de reportes.
 * @returns {Record<string, any>}
 */
function analyzeIntelisisFile(filePath, reportsDir = path.join(__dirname, 'Reportes')) {
  const rawContent = readFileAutoEncoding(filePath)
  const cleanContent = removeSqlComments(stripIntelisisComments(rawContent)).replace(/&/g, '')
  const parsedObj = mergeContinueFieldsInObject(parseIntelisisToObject(cleanContent))

  return {
    [path.basename(filePath)]: analyzeObjectDependencies(parsedObj, filePath, reportsDir),
  }
}

module.exports = {
  analyzeIntelisisFile,
}
