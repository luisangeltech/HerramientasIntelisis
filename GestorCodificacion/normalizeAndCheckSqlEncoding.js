const path = require('path')
const {
  convertFilesEncodingWithReport,
  findFilesWithDifferentEncoding,
} = require('../shared/files/encodingTasks')
const { runCli } = require('../shared/utils/cli')

const SQL_DIR = path.join(__dirname, '..', 'ComparadorSQL', 'Testing', 'Original')
const OUTPUT_DIR = path.join(__dirname, 'output')
const SAMPLE_SQL_FILES = [
  path.join(SQL_DIR, 'dbo.AjusteAnual.StoredProcedure.sql'),
]

async function run() {
  // Convierte una lista explícita de archivos SQL a UTF-16LE
  convertFilesEncodingWithReport(SAMPLE_SQL_FILES, 'utf-16le', OUTPUT_DIR)

  // Revisa la copia de salida; los archivos fuente permanecen intactos.
  await findFilesWithDifferentEncoding(OUTPUT_DIR, ['.sql'], 'UTF-16LE')
}

if (require.main === module) {
  runCli(run)
}
