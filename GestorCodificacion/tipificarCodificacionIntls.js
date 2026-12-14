const path = require('path')
const { convertDirectoryEncoding } = require('../shared/files/encodingTasks')
const { INTELISIS_COMPONENT_EXTENSIONS } = require('../shared/files/extensions')
const { runCli } = require('../shared/utils/cli')

const TARGET_DIR = path.join(__dirname, 'Testing')

if (require.main === module) {
  runCli(() => convertDirectoryEncoding(TARGET_DIR, INTELISIS_COMPONENT_EXTENSIONS, 'ASCII'))
}
