import { execFileSync } from 'node:child_process'
import { globSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { scopesFor, selectLessons } from './lessons'

const run = (...args: string[]) =>
  execFileSync(process.execPath, ['harness/brief.ts', ...args], { encoding: 'utf8' })

describe('agent context', () => {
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

    expect(brief).toContain('## Static primitive')
    expect(brief).toContain('@newswim/ui/text')
    expect(brief).toContain('## Current package contract')
    expect(brief).not.toContain('## Interactive primitive')
  })

  it('gives a reviewer the relevant questions for a new interactive component', () => {
    const brief = run('example-interactive', 'client', '--review')

    expect(brief).toContain('## Interactive primitive')
    expect(brief).toContain('## Review the proposed API')
    expect(brief).not.toContain('## Before implementation')
  })
})

for (const file of globSync('harness/lessons/*.md')) {
  it(file + ' has a scope, evidence, a decision and verification', () => {
    const content = readFileSync(file, 'utf8')

    expect(scopesFor({ file, content })).not.toHaveLength(0)

    for (const section of ['Evidence', 'Decision', 'Verification']) {
      const body = content.split('## ' + section + '\n')[1]?.split('\n## ')[0]

      expect(body?.trim(), section).toBeTruthy()
    }
  })
}
