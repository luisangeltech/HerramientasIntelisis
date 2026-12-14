const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { runCli } = require('../shared/utils/cli')
const { appendFile, getFileName } = require('../shared/files/fileManager')
const { extractListsFromFile } = require('./intelisisListExtractor')

const TARGET_DIR = path.join(__dirname, '..', 'AnalizadorDependencias', 'Testing')
const REPORT_FILE = path.join(__dirname, 'output', 'reporte.txt')
const ALLOWED_EXTENSIONS = ['.frm', '.rep', '.tbl', '.vis']

async function run() {
  await processDirectory(TARGET_DIR, ALLOWED_EXTENSIONS, filePath => {
    const fileName = getFileName(filePath)
    const banner = `\n**************************************************************************************************\n${fileName}\n**************************************************************************************************\n`

    appendFile(REPORT_FILE, banner)
    console.log(`**************************************************************************************************\n${fileName}`)

    extractListsFromFile(filePath, REPORT_FILE)
  })
}

if (require.main === module) {
  runCli(run)
}
