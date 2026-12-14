const { getFilteredFiles } = require('./fileManager')
const { detectEncoding, convertFileEncoding } = require('./encoding')

/**
 * Convierte una lista de archivos y muestra su codificación antes y después.
 * @param {string[]} filePaths
 * @param {string} targetEncoding
 */
function convertFilesEncodingWithReport(filePaths, targetEncoding) {
  console.log('\n------------------------------------------------\nAntes:')
  for (const filePath of filePaths) {
    console.log(filePath, '->', detectEncoding(filePath))
  }

  for (const filePath of filePaths) {
    convertFileEncoding(filePath, targetEncoding)
  }

  console.log('\n------------------------------------------------\nDespués:')
  for (const filePath of filePaths) {
    console.log(filePath, '->', detectEncoding(filePath))
  }
}

/**
 * Convierte los archivos compatibles de un directorio a la codificación indicada.
 * @param {string} dirPath
 * @param {string[]} extensions
 * @param {string} targetEncoding
 */
async function convertDirectoryEncoding(dirPath, extensions, targetEncoding) {
  const files = await getFilteredFiles(dirPath, extensions)
  convertFilesEncodingWithReport(files, targetEncoding)
}

/**
 * Muestra los archivos cuya codificación detectada difiere de la esperada.
 * @param {string} dirPath
 * @param {string[]} extensions
 * @param {string} expectedEncoding
 * @returns {Promise<string[]>}
 */
async function findFilesWithDifferentEncoding(dirPath, extensions, expectedEncoding) {
  const files = await getFilteredFiles(dirPath, extensions)
  console.log(`[${extensions.join(', ')}] Diferentes a ${expectedEncoding}:`)

  const mismatched = []
  for (const filePath of files) {
    const current = detectEncoding(filePath)
    if (current !== expectedEncoding) {
      console.log(filePath, `(${current})`)
      mismatched.push(filePath)
    }
  }
  return mismatched
}

module.exports = {
  convertFilesEncodingWithReport,
  convertDirectoryEncoding,
  findFilesWithDifferentEncoding,
}
