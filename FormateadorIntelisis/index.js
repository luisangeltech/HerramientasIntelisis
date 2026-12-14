const path = require('path')
const { processDirectory } = require('../shared/files/batch')
const { INTELISIS_COMPONENT_EXTENSIONS } = require('../shared/files/extensions')
const { runCli } = require('../shared/utils/cli')
const { writeFile } = require('../shared/files/fileManager')
const { readFileAutoEncoding } = require('../shared/files/encoding')
const { formatIntelisisWithTabs } = require('../shared/intelisis/formatter')

const TARGET_DIR = path.join(__dirname, 'Testing')
const OUTPUT_DIR = path.join(__dirname, 'output')

function formatFile(sourcePath, outputDir = OUTPUT_DIR) {
  const originalContent = readFileAutoEncoding(sourcePath)
  const formattedContent = formatIntelisisWithTabs(originalContent)
  const outputPath = path.join(outputDir, path.basename(sourcePath))
  writeFile(outputPath, formattedContent)
  return outputPath
}

async function run() {
  await processDirectory(TARGET_DIR, INTELISIS_COMPONENT_EXTENSIONS, sourcePath =>
    formatFile(sourcePath)
  )
}

if (require.main === module) {
  runCli(run)
}

module.exports = { formatFile }
