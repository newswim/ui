import { examples } from './examples'
import type { Part } from './highlight'

export function plainText(parts: Part[]) {
  return parts.map((part) => (typeof part === 'string' ? part : part[1])).join('')
}

type Readme = { intro: string; parts: Part[]; details: string }

const readmes = import.meta.glob<Readme>('../packages/ui/src/*/README.md', {
  eager: true,
  query: '?component-doc',
  import: 'default',
})

type Contract = { client: boolean; maxGzipBytes: { js: number; css: number } }

type Measurement = { name: string; js: number; css: number }

const contracts = import.meta.glob<Contract>('../packages/ui/src/*/contract.json', {
  eager: true,
  import: 'default',
})

const reports = import.meta.glob<Measurement[]>('../reports/imports.json', {
  eager: true,
  import: 'default',
})

const measurements = reports['../reports/imports.json']

function component(slug: string) {
  const dir = '../packages/ui/src/' + slug
  const readme = readmes[dir + '/README.md']
  const contract = contracts[dir + '/contract.json']

  if (!readme || !contract) throw new Error('Missing documentation or contract in ' + dir)

  const { intro, parts, details } = readme
  const [heading, ...summary] = intro.trim().split('\n\n')

  if (!heading?.startsWith('# ') || !summary.length || !parts.length || !details.trim()) {
    throw new Error('Expected a title, summary, TSX example and guidance in ' + dir + '/README.md')
  }

  return {
    slug,
    title: heading.slice(2),
    summary,
    parts,
    details: details.trim().split('\n\n'),
    examples: examples.filter((item) => item.component === slug),
    contract,
    measurement: measurements?.find((item) => item.name === slug),
  }
}

export const components = [...new Set(examples.map((item) => item.component))].sort().map(component)
export type ComponentDoc = ReturnType<typeof component>

export const groups = [
  {
    title: 'Getting started',
    pages: [
      { slug: 'installation', title: 'Installation' },
      { slug: 'composition', title: 'Composition' },
      { slug: 'principles', title: 'Design principles' },
    ],
  },
  {
    title: 'Foundations',
    pages: [
      { slug: 'color', title: 'Color' },
      { slug: 'typography', title: 'Typography' },
      { slug: 'spacing', title: 'Spacing' },
      { slug: 'theming', title: 'Theming' },
    ],
  },
  { title: 'Components', pages: components },
]

export const pages = groups.flatMap(({ pages }) => pages)
