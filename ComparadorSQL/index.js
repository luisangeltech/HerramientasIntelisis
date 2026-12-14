const path = require('path')
const R = require('ramda')
const { readFileAutoEncoding } = require('../shared/files/encoding')
const { fileExists, writeFile } = require('../shared/files/fileManager')
const { processDirectorySync } = require('../shared/files/batch')
const { SQL_EXTENSIONS } = require('../shared/files/extensions')
const { removeWithNoLock } = require('../shared/sql/cleaner')
const { deepObjectToText } = require('../shared/utils/collections')
const { runCli } = require('../shared/utils/cli')

const DEFAULT_REPORT_PATH = path.join(__dirname, 'output', 'reporte.txt')

/**
 * Normaliza un archivo para comparación eliminando diferencias irrelevantes (ej. WITH NOLOCK/ROWLOCK).
 * @param {string} filePath
 * @returns {string}
 */
function cleanFileForCompare(filePath) {
  return removeWithNoLock(readFileAutoEncoding(filePath))
}

/**
 * Calcula las líneas diferentes entre dos cadenas de texto.
 * @param {string} str1
 * @param {string} str2
 * @returns {string[]}
 */
const findLineDiff = (str1, str2) =>
  R.difference(R.split(/\r\n|\n/g, str1), R.split(/\r\n|\n/g, str2))

/**
 * Obtiene las diferencias entre un archivo y su homólogo en `otherDir`.
 * @param {string} filePath
 * @param {string} otherDir
 * @returns {string[]}
 */
const getDiff = R.curry((filePath, otherDir) => {
  const peerFile = path.join(otherDir, path.basename(filePath))
  const contentA = cleanFileForCompare(filePath)
  const contentB = cleanFileForCompare(peerFile)

  const diffAB = findLineDiff(contentA, contentB)
  return diffAB.length === 0 ? findLineDiff(contentB, contentA) : diffAB
})

/**
 * Evalúa si un archivo presenta diferencias respecto a su equivalente en `otherDir`.
 * @param {string} filePath
 * @param {string} otherDir
 * @returns {{ file: string, status: boolean, diff?: string[] } | undefined}
 */
const isDiff = R.curry((filePath, otherDir) => {
  const peerFile = path.join(otherDir, path.basename(filePath))
  if (!fileExists(peerFile)) return undefined

  const fileName = path.basename(filePath)
  console.log('Process:', fileName)

  const diffLines = getDiff(filePath, otherDir)
  console.log('diffFile:', diffLines)

  if (diffLines.length === 0) {
    return { file: fileName, status: false }
  }

  return { file: fileName, status: true, diff: diffLines }
})

/**
 * Compara todos los archivos de `dir1` con extensión `extensions` contra `dir2`.
 * @param {string} dir1
 * @param {string} dir2
 * @param {string[]} [extensions=['.sql']]
 */
function compareDirectories(dir1, dir2, extensions = SQL_EXTENSIONS) {
  return processDirectorySync(dir1, extensions, filePath => isDiff(filePath, dir2))
    .filter(Boolean)
}

/**
 * Escribe el reporte de diferencias en `output/reporte.txt`.
 * @param {unknown} data
 * @param {string} [reportPath=DEFAULT_REPORT_PATH]
 */
function generateReport(data, reportPath = DEFAULT_REPORT_PATH) {
  const body =
    Array.isArray(data) && data.length > 0 ? data.join('\n') : deepObjectToText(data)
  writeFile(reportPath, `Reporte de diferencias:\n${body}`)
}

const reportChangesList = R.curry((dir1, dir2) =>
  generateComparisonReport(dir1, dir2, item => item.status, items => items.map(item => item.file))
)

const reportNoChangeList = R.curry((dir1, dir2) =>
  generateComparisonReport(
    dir1,
    dir2,
    item => item.status === false,
    items => items.map(item => item.file)
  )
)

const reportChangesDetailList = R.curry((dir1, dir2) =>
  generateComparisonReport(dir1, dir2, item => item.status)
)

/**
 * Genera un reporte con el subconjunto indicado de resultados de comparación.
 * @param {string} dir1
 * @param {string} dir2
 * @param {(result: { status: boolean }) => boolean} includeResult
 * @param {(results: object[]) => unknown} [transform]
 */
function generateComparisonReport(dir1, dir2, includeResult, transform = results => results) {
  const results = compareDirectories(dir1, dir2, SQL_EXTENSIONS).filter(includeResult)
  generateReport(transform(results))
}

const reportFile = R.curry((filePath, dir2) => generateReport(getDiff(filePath, dir2)))

if (require.main === module) {
  const dir1 = path.join(__dirname, 'Testing', 'Original')
  const dir2 = path.join(__dirname, 'Testing', 'Comparison')

  runCli(() => reportChangesDetailList(dir1, dir2))
}

module.exports = {
  diffX: {
    isDiff,
    getDiff,
    reportFile,
    reportChangesList,
    reportNoChangeList,
    reportChangesDetailList,
  },
}
