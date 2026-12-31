import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { build, type Metafile, type OutputFile } from 'esbuild'
import { afterAll, describe, expect, it } from 'vitest'

type Contract = {
  client: boolean
  imports: string[]
  maxGzipBytes: { js: number; css: number }
}

const read = (path: string) => readFileSync(path, 'utf8')
const ui = 'packages/ui'
const manifest = JSON.parse(read(ui + '/package.json'))

const names = readdirSync(ui + '/src', { withFileTypes: true })
  .filter((file) => file.isDirectory())
  .map((file) => file.name)
  .sort()

function collectImports(inputs: Metafile['inputs'], dist: string) {
  const imports = new Set<string>()

  for (const [file, metadata] of Object.entries(inputs)) {
    if (file === '<stdin>' || /(^|\/)node_modules\//.test(file)) continue

    expect(file.startsWith(dist), 'Unexpected sibling or private source ' + file).toBe(true)

    for (const edge of metadata.imports) {
      const specifier = edge.original ?? edge.path

      if (specifier.startsWith('.') || /^react(\/|$)/.test(specifier)) continue

      imports.add(specifier)
    }
  }

  return [...imports].sort()
}

function gzipBytes(files: OutputFile[], extension: string) {
  const file = files.find((output) => output.path.endsWith(extension))

  expect(file, 'Missing consumer output ' + extension).toBeDefined()

  return gzipSync(file!.contents).length
}

async function measure(name: string) {
  const dist = ui + '/dist/' + name + '/'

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

  expect(inputs).toContain(dist + 'index.js')

  return {
    name,
    client: /^['"]use client['"]/.test(read(dist + 'index.js')),
    inputs: inputs.length,
    js: gzipBytes(outputFiles, '.js'),
    css: gzipBytes(outputFiles, '.css'),
    imports: collectImports(metafile.inputs, dist),
    usesBaseUI: inputs.some((file) => file.includes('/@base-ui/')),
  }
}

const results: Awaited<ReturnType<typeof measure>>[] = []

it('exposes exactly one subpath per component', () => {
  expect(names.length).toBeGreaterThan(0)
  expect(Object.keys(manifest.exports).sort()).toEqual(names.map((name) => './' + name))
})

describe.each(names)('%s package', (name) => {
  const src = ui + '/src/' + name + '/'

  it('ships a typed entry and has documentation, examples and tests', () => {
    expect(manifest.exports['./' + name]).toEqual({
      types: './dist/' + name + '/index.d.ts',
      import: './dist/' + name + '/index.js',
    })

    expect(read(ui + '/dist/' + name + '/index.d.ts').trim()).not.toBe('')

    for (const file of ['README.md', 'examples.tsx', name + '.test.tsx']) {
      expect(read(src + file).trim(), file).not.toBe('')
    }
  })

  it('respects its client, import and gzip limits', async () => {
    const contract: Contract = JSON.parse(read(src + 'contract.json'))
    const result = await measure(name)

    results.push(result)

    expect.soft(result.client).toBe(contract.client)
    expect.soft(result.imports).not.toContain('@base-ui/react')
    expect.soft(result.imports).toEqual(contract.imports.toSorted())
    expect.soft(result.js, 'JS gzip bytes').toBeLessThanOrEqual(contract.maxGzipBytes.js)
    expect.soft(result.css, 'CSS gzip bytes').toBeLessThanOrEqual(contract.maxGzipBytes.css)

    if (!contract.client) {
      expect(result.usesBaseUI).toBe(false)
    }
  })
})

afterAll(() => {
  const report = results.map(({ name, client, inputs, js, css, imports }) => ({
    name,
    client,
    inputs,
    js,
    css,
    imports: imports.join(', '),
  }))

  console.table(report)
  mkdirSync('reports', { recursive: true })
  writeFileSync('reports/imports.json', JSON.stringify(report, null, 2) + '\n')
})
