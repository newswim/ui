import { execFileSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { scopesFor, references, selectLessons } from './lessons'

const run = (...args: string[]) =>
  execFileSync(process.execPath, ['tools/brief/brief.ts', ...args], { encoding: 'utf8' })

const read = (file: string) => readFileSync(file, 'utf8').trim()

describe('agent context', () => {
  it('makes each guide reachable from the repository skill without running the CLI', () => {
    const root = dirname(references)
    const skill = read(join(root, 'SKILL.md'))

    expect(read('AGENTS.md')).toContain(root + '/SKILL.md')

    for (const file of globSync('*.md', { cwd: references })) {
      expect(skill).toContain('(references/' + file + ')')
      expect(read(join(references, file))).not.toBe('')
    }
  })

  it('selects shared, boundary and exact component lessons once each', () => {
    const lessons = ['all', 'client', 'dialog', 'client, dialog', 'static', 'text'].map(
      (scope) => ({
        file: scope,
        content: 'Applies to ' + scope,
      }),
    )

    const selected = selectLessons(lessons, 'dialog', 'client')

    expect(selected.map((lesson) => lesson.file)).toEqual([
      'all',
      'client',
      'dialog',
      'client, dialog',
    ])

    expect(selectLessons(lessons, 'all', 'all')).toEqual(lessons)
  })

  it('points to the file when lesson routing is ambiguous', () => {
    expect(() => scopesFor({ file: 'example.md', content: 'Applies to client|dialog' })).toThrow(
      'example.md',
    )
  })

  it('loads the existing static contract and usage guidance', () => {
    const brief = run('text')

    expect(brief).toContain(read(references + '/foundations.md'))
    expect(brief).toContain(read(references + '/documentation.md'))
    expect(brief).toContain(read(references + '/static.md'))
    expect(brief).toContain(read('packages/ui/src/text/README.md'))
    expect(brief).toContain(read('packages/ui/src/text/contract.json'))
    expect(brief).not.toContain(read(references + '/client.md'))
  })

  it('gives a reviewer the relevant questions for a new interactive component', () => {
    const brief = run('example-interactive', 'client', '--review')

    expect(brief).toContain(read(references + '/client.md'))
    expect(brief).toContain(read(references + '/foundations.md'))
    expect(brief).toContain(read(references + '/documentation.md'))
    expect(brief).toContain(read(references + '/review.md'))
    expect(brief).not.toContain(read(references + '/component.md'))
  })
})

for (const file of globSync(references + '/lessons/*.md')) {
  it(file + ' has a scope, evidence, a decision and verification', () => {
    const content = readFileSync(file, 'utf8')

    expect(scopesFor({ file, content })).not.toHaveLength(0)

    for (const section of ['Evidence', 'Decision', 'Verification']) {
      const body = content.split('## ' + section + '\n')[1]?.split('\n## ')[0]

      expect(body?.trim(), section).toBeTruthy()
    }
  })
}
