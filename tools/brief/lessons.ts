export const references = '.agents/skills/newswim-ui/references'

type Lesson = { file: string; content: string }

export function scopesFor({ file, content }: Lesson) {
  const scopes = content.match(/^Applies to (.+)$/m)?.[1]?.split(', ')

  if (!scopes || scopes.some((scope) => !/^[a-z][a-z0-9-]*$/.test(scope))) {
    throw new Error(file + ' needs an Applies to line with comma-separated scopes')
  }

  return scopes
}

export function selectLessons(lessons: Lesson[], name: string, boundary: string) {
  const relevant = new Set(['all', name, boundary])

  return lessons.filter(
    (lesson) => name === 'all' || scopesFor(lesson).some((scope) => relevant.has(scope)),
  )
}
