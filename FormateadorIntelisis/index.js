const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { INTELISIS_COMPONENT_EXTENSIONS } = require('../shared/files/extensions')
const { runCli } = require('../shared/utils/cli')
const { writeFile } = require('../shared/files/fileManager')
const { readFileAutoEncoding } = require('../shared/files/encoding')
const { formatIntelisisWithTabs } = require('../shared/intelisis/formatter')

const TARGET_DIR = path.join(__dirname, 'Testing')

async function run() {
  await processDirectory(TARGET_DIR, INTELISIS_COMPONENT_EXTENSIONS, filePath => {
    const originalContent = readFileAutoEncoding(filePath)
    const formattedContent = formatIntelisisWithTabs(originalContent)
    writeFile(filePath, formattedContent)
  })
}

if (require.main === module) {
  runCli(run)
}
