import { execFileSync } from 'node:child_process'
import { copyFileSync, globSync, rmSync, writeFileSync } from 'node:fs'

const root = 'packages/ui'

rmSync(root + '/dist', { recursive: true, force: true })
execFileSync('tsc', ['-p', root], { stdio: 'inherit' })

for (const source of globSync(root + '/src/*/*.css')) {
  const target = source.replace('/src/', '/dist/')

  copyFileSync(source, target)
  writeFileSync(target + '.d.ts', 'export {}\n')
}
