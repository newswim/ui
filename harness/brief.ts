import assert from 'node:assert/strict'
import { globSync, readFileSync, existsSync } from 'node:fs'

const print = (...args: string[]) => {
  if (!process.argv.includes('--validate')) console.log(...args)
}
const [component, kind] = process.argv.slice(2)
assert(
  component && /^(all|[a-z][a-z0-9-]*)$/.test(component),
  'Usage: pnpm brief <name> [static|client]',
)
const path = 'packages/ui/src/' + component + '/contract.json'
const boundary = existsSync(path)
  ? JSON.parse(readFileSync(path, 'utf8')).client
    ? 'client'
    : 'static'
  : kind
assert(
  component === 'all' || boundary === 'static' || boundary === 'client',
  'For a new component specify static or client',
)
print(readFileSync('docs/component.md', 'utf8'))
if (existsSync(path)) print(path, readFileSync(path, 'utf8'))
for (const file of [...globSync('docs/lessons/*.md')].sort()) {
  const content = readFileSync(file, 'utf8')
  const scopes = content.match(/^Applies to (.+)$/m)?.[1]?.split(', ')
  assert(
    scopes && scopes.every((s) => /^[a-z][a-z0-9-]*$/.test(s)),
    file + ' needs an Applies to line',
  )
  for (const section of ['Evidence', 'Decision', 'Verification']) {
    assert(content.includes('## ' + section + '\n'), file + ' needs ' + section)
  }
  if (component === 'all' || scopes.some((s) => s === 'all' || s === component || s === boundary))
    print(file + '\n' + content)
}
