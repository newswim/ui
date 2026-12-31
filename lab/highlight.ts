import { readFile } from 'node:fs/promises'
import { extname, relative, resolve } from 'node:path'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript.js'
import 'prismjs/components/prism-jsx.js'
import 'prismjs/components/prism-tsx.js'
import 'prismjs/components/prism-bash.js'
import type { Plugin } from 'vite'

export type Part = string | [kind: string, text: string]

// Send only text and token names to React. Grammars stay in the build process.
function flatten(tokens: Prism.TokenStream, kind = ''): Part[] {
  if (Array.isArray(tokens)) return tokens.flatMap((token) => flatten(token, kind))

  if (typeof tokens === 'string') return kind ? [[kind, tokens]] : [tokens]

  return flatten(tokens.content, tokens.type)
}

function highlight(code: string, language: string) {
  const grammar = Prism.languages[language]

  if (!grammar) throw new Error('Unknown snippet language: ' + language)

  return flatten(Prism.tokenize(code.trim(), grammar))
}

function markdown(source: string, file: string, component: boolean) {
  const [intro, rest, extra] = source.split(/^```tsx[ \t]*$/m)
  const [code, details, other] = rest?.split(/^```[ \t]*$/m) ?? []

  if (
    !code ||
    details === undefined ||
    (component && (extra !== undefined || other !== undefined))
  ) {
    throw new Error('Expected a single TSX example in ' + file)
  }

  const parts = highlight(code, 'tsx')

  return component ? { intro, parts, details } : parts
}

const workspace = resolve(import.meta.dirname, '..')

export function samples(): Plugin {
  return {
    name: 'documentation-samples',
    enforce: 'pre',
    async load(id) {
      const [file, query] = id.split('?')

      if (!file || (query !== 'sample' && query !== 'component-doc')) return

      const path = relative(workspace, file).replaceAll('\\', '/')

      const allowed =
        query === 'component-doc'
          ? /^packages\/ui\/src\/[^/]+\/README\.md$/
          : /^(README\.md|lab\/snippets\/[^/]+)$/

      if (!allowed.test(path)) throw new Error('Unexpected documentation path: ' + path)

      const source = (await readFile(file, 'utf8')).replaceAll('\r\n', '\n')
      const extension = extname(file.replace(/\.txt$/, '')).slice(1)

      const data =
        extension === 'md'
          ? markdown(source, file, query === 'component-doc')
          : highlight(source, extension === 'sh' ? 'bash' : extension)

      return 'export default ' + JSON.stringify(data)
    },
  }
}
