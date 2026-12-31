import type { ComponentType } from 'react'

const modules = import.meta.glob<Record<string, ComponentType>>(
  '../packages/ui/src/*/examples.tsx',
  { eager: true },
)

export const examples = Object.entries(modules).flatMap(([file, module]) => {
  const component = file.split('/').at(-2)!
  const entries = Object.entries(module)

  if (!entries.length) throw new Error('No examples in ' + file)

  return entries.map(([name, Example]) => ({ component, name, Example }))
})
