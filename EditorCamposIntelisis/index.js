const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { runCli } = require('../shared/utils/cli')
const { copyFileToDirectory, writeFile, appendFile, getFileName } = require('../shared/files/fileManager')
const { changeFieldContent, extractListField } = require('../shared/intelisis/fields')

const TARGET_DIR = path.join(__dirname, 'Testing')
const OUTPUT_DIR = path.join(__dirname, 'output')
const REPORT_FILE = path.join(OUTPUT_DIR, 'reporte.txt')

/**
 * Aplica un cambio sobre una copia de salida si el campo cumple la condición.
 * @param {string} outputPath
 * @param {string} condition
 * @param {string} fieldName
 * @param {string} componentName
 * @param {string} newValue
 */
function applyFieldUpdate(outputPath, condition, fieldName, componentName, newValue) {
  const updatedContent = changeFieldContent(
    outputPath,
    condition,
    fieldName,
    componentName,
    newValue,
    REPORT_FILE
  )
  if (updatedContent !== false) {
    writeFile(outputPath, updatedContent)
  }
}

async function run() {
  await processDirectory(TARGET_DIR, '.frm', filePath => {
    const fileName = getFileName(filePath)
    const outputPath = copyFileToDirectory(filePath, OUTPUT_DIR)
    console.log(`Archivo: "${fileName}"`)
    appendFile(
      REPORT_FILE,
      `\n--------------------------------------------------------------------------------------\n` +
        `Archivo: "${fileName}"\n`
    )

    applyFieldUpdate(outputPath, 'Normal', 'VentanaTipoMarco', 'Forma', 'Sencillo')

    const folders = extractListField(outputPath, 'Forma', 'ListaCarpetas') || []
    for (const folderComp of folders) {
      applyFieldUpdate(outputPath, 'Negro', 'FichaColorFondo', folderComp, 'Plata')
    }
  })
}

if (require.main === module) {
  runCli(run)
}
