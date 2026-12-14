const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const { processFormFile } = require('./index')

test('processFormFile edita una copia y conserva el formulario de prueba', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'intelisis-editor-test-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const testDirectory = path.join(root, 'Testing')
  const outputDirectory = path.join(root, 'output')
  const sourcePath = path.join(testDirectory, 'Forma.frm')
  const sourceContent =
    '[Forma]\nVentanaTipoMarco=Normal\nListaCarpetas=Carpeta\n[Carpeta]\nFichaColorFondo=Negro'
  fs.mkdirSync(testDirectory)
  fs.writeFileSync(sourcePath, sourceContent)
  const originalLog = console.log
  console.log = () => {}

  try {
    const outputPath = processFormFile(sourcePath, outputDirectory)
    const outputContent = fs.readFileSync(outputPath, 'utf8')

    assert.equal(fs.readFileSync(sourcePath, 'utf8'), sourceContent)
    assert.match(outputContent, /VentanaTipoMarco=Sencillo/)
    assert.match(outputContent, /FichaColorFondo=Plata/)
    assert.equal(fs.existsSync(path.join(outputDirectory, 'reporte.txt')), true)
  } finally {
    console.log = originalLog
  }
})
