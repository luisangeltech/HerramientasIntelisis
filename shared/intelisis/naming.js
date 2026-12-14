const path = require('path')
const { escapeRegExp } = require('../utils/regex')
const { appendFile, writeFile, deleteIfEmpty } = require('../files/fileManager')
const { uniqueArray } = require('../utils/collections')
const {
  stripIntelisisComments,
  stripTrailingBracket,
  stripEmptyLines,
  addSpacingBeforeComponents,
} = require('./formatter')

/**
 * Convierte una ruta tipo `Archivo.frm` a nomenclatura MAVI (`Archivo_FRM_MAVI.esp`).
 * @param {string} filePath
 * @returns {string}
 */
function espToMaviName(filePath) {
  const ext = path.extname(filePath).replace('.', '').toUpperCase()
  const base = filePath.slice(0, filePath.length - path.extname(filePath).length)
  return `${base}_${ext}_MAVI.esp`
}

/**
 * Convierte una ruta tipo `Archivo_FRM_MAVI.esp` a su nombre original (`Archivo.frm`).
 * @param {string} filePath
 * @returns {string}
 */
function maviToEspName(filePath) {
  const fileName = path.basename(filePath)
  const match = fileName.match(/^(.*?)_(dlg|frm|rep|tbl|vis)(?=_)/i)
  if (match) {
    return `${match[1]}.${match[2].toLowerCase()}`
  }
  return fileName.replace(/(_|\.).*$/g, '')
}

/**
 * Separa componentes cuya cabecera no coincide con el archivo actual,
 * moviéndolos a archivos `*_MAVI.esp` en `outputDir` y limpiando el archivo origen.
 * @param {string} filePath
 * @param {string} content
 * @param {string} [outputDir='Testing']
 */
function splitMisplacedComponents(filePath, content, outputDir = 'Testing') {
  if (deleteIfEmpty(filePath, content)) return

  const expectedCompPrefix = maviToEspName(filePath)
  const withSentinel = `${content}\n[`
  const cleanText = stripIntelisisComments(withSentinel)

  const misplacedRegex = new RegExp(
    `\\[(?!\\w+;)(?!${escapeRegExp(expectedCompPrefix)})(?=.*?\\/.*?\\])[^~]*?(?=(\\n|)^\\[)`,
    'gim'
  )

  if (!misplacedRegex.test(cleanText)) return

  const misplacedText = `${cleanText.match(misplacedRegex).join('\n')}\n[`
  const compHeaders = misplacedText.match(/(?<=\[).*?\.(frm|vis|tbl|dlg|rep)/gi)

  if (compHeaders) {
    const uniqueHeaders = uniqueArray(compHeaders)
    for (const header of uniqueHeaders) {
      const targetFileName = espToMaviName(header)
      const byHeaderRegex = new RegExp(`^\\[(.*?|)${escapeRegExp(header)}[^]*?(?=^\\[)`, 'gim')
      const blockMatches = misplacedText.match(byHeaderRegex) || []
      const formattedBlock = addSpacingBeforeComponents(
        stripTrailingBracket(stripEmptyLines(blockMatches.join('\n')))
      )

      appendFile(path.join(outputDir, targetFileName), `\n${formattedBlock}`)
    }
  }

  let remaining = withSentinel.replace(misplacedRegex, '')
  remaining = stripTrailingBracket(remaining)
  if (!/\w+/.test(stripIntelisisComments(remaining))) {
    deleteIfEmpty(filePath, remaining)
  } else {
    writeFile(filePath, remaining)
  }
}

module.exports = {
  espToMaviName,
  maviToEspName,
  splitMisplacedComponents,
}
