const path = require('path')
const {
  convertFilesEncodingWithReport,
  findFilesWithDifferentEncoding,
} = require('../shared/files/encodingTasks')
const { runCli } = require('../shared/utils/cli')

const SQL_DIR = path.join(__dirname, '..', 'ComparadorSQL', 'Data')
const SAMPLE_SQL_FILES = [
  path.join(SQL_DIR, 'dbo.AjusteAnual.StoredProcedure.sql'),
]

async function run() {
  // Convierte una lista explícita de archivos SQL a UTF-16LE
  convertFilesEncodingWithReport(SAMPLE_SQL_FILES, 'utf-16le')

  // Opcional: detectar archivos .sql en la carpeta que no estén en UTF-16LE
  await findFilesWithDifferentEncoding(SQL_DIR, ['.sql'], 'UTF-16LE')
}

if (require.main === module) {
  runCli(run)
}
