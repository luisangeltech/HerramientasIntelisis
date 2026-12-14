const path = require('path')
const { getFilteredFiles } = require('../shared/files/fileManager')
const { convertBrFieldsToNewListVersion } = require('../shared/intelisis/fields')
const { runCli } = require('../shared/utils/cli')

const TARGET_DIR = path.join(__dirname, 'Testing')
const OUTPUT_DIR = path.join(__dirname, 'output')
const ALLOWED_EXTENSIONS = ['.vis', '.tbl']

async function run() {
  const files = await getFilteredFiles(TARGET_DIR, ALLOWED_EXTENSIONS)

  convertBrFieldsToNewListVersion({
    files,
    outputDir: OUTPUT_DIR,
    field: ['ListaCampos', 'SQL', 'ListaEnCaptura'],
    rgx: [
      /<BR>/gi,
      /<BR>\s+|<BR>/gi,
      /<BR>/gi,
    ],
  })
}

if (require.main === module) {
  runCli(run)
}
