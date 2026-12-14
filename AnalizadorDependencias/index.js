const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { runCli } = require('../shared/utils/cli')
const { analyzeIntelisisFile } = require('./dependencyAnalyzer')

const TESTING_DIR = path.join(__dirname, 'Testing')
const REPORTS_DIR = path.join(__dirname, 'Reportes')
const SAMPLE_FILE = path.join(TESTING_DIR, 'DM0269OrdenadorRutaDeRepartoFrm.frm')
const ALLOWED_EXTENSIONS = ['.frm', '.tbl', '.vis', '.dlg', '.rep']

async function run() {
  // Analizar un archivo individual
  console.log(analyzeIntelisisFile(SAMPLE_FILE, REPORTS_DIR))

  // Analizar todos los archivos compatibles en la carpeta Testing.
  await processDirectory(TESTING_DIR, ALLOWED_EXTENSIONS, filePath => {
    console.log('----------------------------------------------------------')
    console.log(path.basename(filePath))
    console.log('----------------------------------------------------------')
    console.log(analyzeIntelisisFile(filePath, REPORTS_DIR))
  })
}

if (require.main === module) {
  runCli(run)
}

module.exports = {
  analyzeIntelisisFile,
}
