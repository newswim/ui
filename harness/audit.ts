import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { build } from 'esbuild'

const read = (path: string) => readFileSync(path, 'utf8')
const ui = 'packages/ui'
const names = readdirSync(ui + '/src', { withFileTypes: true })
  .filter((file) => file.isDirectory())
  .map((file) => file.name)
  .sort()
const manifest = JSON.parse(read(ui + '/package.json'))
assert(names.length)
assert.deepEqual(
  Object.keys(manifest.exports).sort(),
  names.map((name) => './' + name),
  'Expose exactly one subpath per component',
)

type Contract = { client: boolean; imports: string[]; maxGzipBytes: { js: number; css: number } }

async function audit(name: string) {
  const src = ui + '/src/' + name + '/'
  const dist = ui + '/dist/' + name + '/'
  for (const file of ['README.md', 'examples.tsx', name + '.test.tsx']) {
    assert(read(src + file).trim(), 'Missing evidence: ' + src + file)
  }
  const contract: Contract = JSON.parse(read(src + 'contract.json'))
  const path = './' + name
  assert.deepEqual(manifest.exports[path], {
    types: './dist/' + name + '/index.d.ts',
    import: './dist/' + name + '/index.js',
  })
  assert(read(dist + 'index.d.ts').trim())
  assert.equal(
    /^['"]use client['"]/.test(read(dist + 'index.js')),
    contract.client,
    name + ' client boundary',
  )
  const { metafile, outputFiles } = await build({
    stdin: { contents: 'export * from "@newswim/ui/' + name + '"', resolveDir: process.cwd() },
    external: ['react', 'react-dom'],
    format: 'esm',
    minify: true,
    bundle: true,
    platform: 'browser',
    outdir: 'reports',
    metafile: true,
    write: false,
    legalComments: 'none',
  })
  const inputs = Object.keys(metafile.inputs)
  assert(inputs.includes(dist + 'index.js'), 'Expected workspace resolution for ' + name)
  const imports = new Set<string>()
  for (const [file, metadata] of Object.entries(metafile.inputs)) {
    if (file.startsWith('node_modules/') || file.includes('/node_modules/') || file === '<stdin>')
      continue
    assert(file.startsWith(dist), name + ' reached a sibling or a private source: ' + file)
    for (const edge of metadata.imports) {
      const specifier = edge.original ?? edge.path
      if (specifier.startsWith('.') || /^react(\/|$)/.test(specifier)) continue
      assert(specifier !== '@base-ui/react', 'Import a specific Base UI primitive')
      imports.add(specifier)
    }
  }
  assert.deepEqual([...imports].sort(), contract.imports.toSorted(), name + ' direct dependencies')
  if (!contract.client) {
    assert(!inputs.some((file) => file.includes('/@base-ui/')), name + ' pulled in Base UI')
  }
  const bytes = (ext: string) => {
    const file = outputFiles.find((file) => file.path.endsWith('.' + ext))
    assert(file, name + ' omitted ' + ext)
    return gzipSync(file.contents).length
  }
  const js = bytes('js')
  const css = bytes('css')
  assert(
    js <= contract.maxGzipBytes.js && css <= contract.maxGzipBytes.css,
    name + ' exceeds gzip budget: ' + js + ' JS, ' + css + ' CSS',
  )
  return {
    name,
    client: contract.client,
    inputs: inputs.length,
    js,
    css,
    imports: [...imports].join(', '),
  }
}

const results = await Promise.all(names.map(audit))
console.table(results)
mkdirSync('reports', { recursive: true })
writeFileSync('reports/imports.json', JSON.stringify(results, null, 2) + '\n')
