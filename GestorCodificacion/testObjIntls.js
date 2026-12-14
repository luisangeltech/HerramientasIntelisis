const path = require('path')
const { findFilesWithDifferentEncoding } = require('../shared/files/encodingTasks')
const { INTELISIS_COMPONENT_EXTENSIONS } = require('../shared/files/extensions')
const { runCli } = require('../shared/utils/cli')

const TARGET_DIR = path.join(__dirname, '..', 'AnalizadorDependencias', 'Testing')

if (require.main === module) {
  runCli(() =>
    findFilesWithDifferentEncoding(TARGET_DIR, INTELISIS_COMPONENT_EXTENSIONS, 'ISO-8859-1')
  )
}
