const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { test } = require('node:test')
const { formatFile } = require('./index')

test('formatFile conserva la entrada y escribe el formato en output', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'intelisis-format-test-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  const testDirectory = path.join(root, 'Testing')
  const outputDirectory = path.join(root, 'output')
  const sourcePath = path.join(testDirectory, 'Forma.frm')
  const sourceContent = '[Forma]\nNombre=Ventas'
  fs.mkdirSync(testDirectory)
  fs.writeFileSync(sourcePath, sourceContent)

  const outputPath = formatFile(sourcePath, outputDirectory)

  assert.equal(fs.readFileSync(sourcePath, 'utf8'), sourceContent)
  assert.equal(fs.readFileSync(outputPath, 'utf8'), '[Forma]\n\tNombre=Ventas\n')
})
