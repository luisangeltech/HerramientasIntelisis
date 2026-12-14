const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { runCli } = require('../shared/utils/cli')
const { writeFile, appendFile, getFileName } = require('../shared/files/fileManager')
const { changeFieldContent, extractListField } = require('../shared/intelisis/fields')

const TARGET_DIR = path.join(__dirname, 'Testing')
const REPORT_FILE = path.join(__dirname, 'Reporte.txt')

/**
 * Aplica un cambio sobre un campo específico y sobrescribe el archivo si hubo modificación.
 * @param {string} filePath
 * @param {string} condition
 * @param {string} fieldName
 * @param {string} componentName
 * @param {string} newValue
 */
function applyFieldUpdate(filePath, condition, fieldName, componentName, newValue) {
  const updatedContent = changeFieldContent(
    filePath,
    condition,
    fieldName,
    componentName,
    newValue,
    REPORT_FILE
  )
  if (updatedContent !== false) {
    writeFile(filePath, updatedContent)
  }
}

async function run() {
  await processDirectory(TARGET_DIR, '.frm', filePath => {
    const fileName = getFileName(filePath)
    console.log(`Archivo: "${fileName}"`)
    appendFile(
      REPORT_FILE,
      `\n--------------------------------------------------------------------------------------\n` +
        `Archivo: "${fileName}"\n`
    )

    applyFieldUpdate(filePath, 'Normal', 'VentanaTipoMarco', 'Forma', 'Sencillo')

    const folders = extractListField(filePath, 'Forma', 'ListaCarpetas') || []
    for (const folderComp of folders) {
      applyFieldUpdate(filePath, 'Negro', 'FichaColorFondo', folderComp, 'Plata')
    }
  })
}

if (require.main === module) {
  runCli(run)
}
