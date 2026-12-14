const fs = require('fs')
const chardet = require('chardet')
const iconvlite = require('iconv-lite')

/**
 * Detecta la codificación original de un archivo.
 * @param {string} filePath - Ruta del archivo.
 * @returns {string} Nombre de la codificación detectada.
 */
function detectEncoding(filePath) {
  return chardet.detectFileSync(filePath)
}

/**
 * Lee y decodifica el contenido de un archivo usando la codificación indicada.
 * @param {string} filePath - Ruta del archivo.
 * @param {string} encoding - Codificación para decodificar (ej. 'latin1', 'utf-16le', 'ASCII').
 * @returns {string}
 */
function readFileWithEncoding(filePath, encoding) {
  return iconvlite.decode(fs.readFileSync(filePath), encoding)
}

/**
 * Detecta automáticamente la codificación de un archivo y devuelve su contenido decodificado.
 * @param {string} filePath - Ruta del archivo.
 * @returns {string}
 */
function readFileAutoEncoding(filePath) {
  const encoding = detectEncoding(filePath) || 'utf8'
  return readFileWithEncoding(filePath, encoding)
}

/**
 * Codifica un texto en la codificación indicada y lo escribe en disco.
 * @param {string} filePath - Ruta del archivo destino.
 * @param {string} content - Contenido de texto.
 * @param {string} [encoding='utf8'] - Codificación de salida.
 */
function writeFileWithEncoding(filePath, content, encoding = 'utf8') {
  const buffer = iconvlite.encode(content, encoding)
  fs.writeFileSync(filePath, buffer)
}

/**
 * Convierte un archivo de su codificación detectada hacia una codificación destino.
 * @param {string} filePath - Ruta del archivo.
 * @param {string} targetEncoding - Codificación destino.
 */
function convertFileEncoding(filePath, targetEncoding) {
  const content = readFileAutoEncoding(filePath)
  writeFileWithEncoding(filePath, content, targetEncoding)
}

module.exports = {
  detectEncoding,
  readFileWithEncoding,
  readFileAutoEncoding,
  writeFileWithEncoding,
  convertFileEncoding,
}
