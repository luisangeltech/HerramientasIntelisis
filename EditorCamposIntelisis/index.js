const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { runCli } = require('../shared/utils/cli')
const { copyFileToDirectory, writeFile, appendFile, getFileName } = require('../shared/files/fileManager')
const { changeFieldContent, extractListField } = require('../shared/intelisis/fields')

const TARGET_DIR = path.join(__dirname, 'Testing')
const OUTPUT_DIR = path.join(__dirname, 'output')

/**
 * Aplica un cambio sobre una copia de salida si el campo cumple la condición.
 * @param {string} outputPath
 * @param {string} condition
 * @param {string} fieldName
 * @param {string} componentName
 * @param {string} newValue
 */
function applyFieldUpdate(outputPath, condition, fieldName, componentName, newValue, reportFile) {
  const updatedContent = changeFieldContent(
    outputPath,
    condition,
    fieldName,
    componentName,
    newValue,
    reportFile
  )
  if (updatedContent !== false) {
    writeFile(outputPath, updatedContent)
  }
}

function processFormFile(sourcePath, outputDir = OUTPUT_DIR) {
  const fileName = getFileName(sourcePath)
  const outputPath = copyFileToDirectory(sourcePath, outputDir)
  const reportFile = path.join(outputDir, 'reporte.txt')

  console.log(`Archivo: "${fileName}"`)
  appendFile(
    reportFile,
    `\n--------------------------------------------------------------------------------------\n` +
      `Archivo: "${fileName}"\n`
  )

  applyFieldUpdate(outputPath, 'Normal', 'VentanaTipoMarco', 'Forma', 'Sencillo', reportFile)

  const folders = extractListField(outputPath, 'Forma', 'ListaCarpetas') || []
  for (const folderComp of folders) {
    applyFieldUpdate(outputPath, 'Negro', 'FichaColorFondo', folderComp, 'Plata', reportFile)
  }

  return outputPath
}

async function run() {
  await processDirectory(TARGET_DIR, '.frm', sourcePath => processFormFile(sourcePath))
}

if (require.main === module) {
  runCli(run)
}

module.exports = { processFormFile }
