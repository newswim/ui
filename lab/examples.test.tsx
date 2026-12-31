import '@newswim/foundations/tokens.css'
import axe from 'axe-core'
import { describe, it, expect } from 'vitest'
import { render } from 'vitest-browser-react'
import { examples } from './examples'

const environments = [
  { scheme: 'light', density: 'default', dir: 'ltr', width: 480 },
  { scheme: 'dark', density: 'compact', dir: 'rtl', width: 240 },
] as const

for (const { component, name, Example } of examples) {
  describe(component + ' / ' + name, () => {
    for (const { scheme, density, dir, width } of environments) {
      it([scheme, density, dir, width].join(' '), async () => {
        const { container } = await render(
          <section
            data-scheme={scheme}
            data-density={density}
            dir={dir}
            style={{ width, background: 'var(--ns-surface)', color: 'var(--ns-ink)' }}
          >
            <Example />
          </section>,
        )

        const frame = container.querySelector('section')!

        expect(frame.querySelector('[data-ns="' + component + '"]')).toBeVisible()
        expect(frame.scrollWidth).toBeLessThanOrEqual(frame.clientWidth)

        const { violations } = await axe.run(frame, {
          runOnly: {
            type: 'tag',
            values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
          },
        })

        expect(violations.map(({ id, nodes }) => [id, nodes.map((n) => n.failureSummary)])).toEqual(
          [],
        )
      })
    }
  })
}
