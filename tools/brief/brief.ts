import { existsSync, globSync, readFileSync } from 'node:fs'
import { parseArgs } from 'node:util'
import { references, selectLessons } from './lessons.ts'

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { review: { type: 'boolean' } },
})

const [name, requested] = positionals

if (!name || !/^[a-z][a-z0-9-]*$/.test(name) || positionals.length > 2) {
  throw new Error('Usage: pnpm brief <name> [static|client] [--review]')
}

const read = (file: string) => readFileSync(file, 'utf8').trim()
const directory = 'packages/ui/src/' + name
const contract = directory + '/contract.json'
const existing = existsSync(contract)

function resolveBoundary() {
  if (name === 'all') return 'all'

  if (existing) {
    const boundary = JSON.parse(read(contract)).client ? 'client' : 'static'

    if (requested && requested !== boundary) {
      throw new Error(
        'The current contract is ' + boundary + '. Review it before changing boundaries.',
      )
    }

    return boundary
  }

  if (requested === 'static' || requested === 'client') return requested

  throw new Error('For a new component specify static or client.')
}

const boundary = resolveBoundary()

const lessons = Array.from(globSync(references + '/lessons/*.md'))
  .sort()
  .map((file) => ({
    file,
    content: read(file),
  }))

const sections = [
  '# ' + (values.review ? 'Review' : 'Implementation') + ' brief for ' + name,
  read(references + '/principles.md'),
  read(references + '/foundations.md'),
  read(references + '/documentation.md'),
  read(references + (values.review ? '/review.md' : '/component.md')),
]

if (name !== 'all') {
  sections.push(read(references + '/' + boundary + '.md'))
  sections.push('## Working directory\n\n' + directory)

  if (existsSync(directory + '/README.md')) {
    sections.push(read(directory + '/README.md'))
  }

  if (existing) {
    sections.push('## Current package contract\n\n' + read(contract))
  }
}

for (const lesson of selectLessons(lessons, name, boundary)) {
  sections.push(lesson.file + '\n\n' + lesson.content)
}

console.log(sections.join('\n\n'))
