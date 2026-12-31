import '@newswim/foundations/tokens.css'
import { expect, it } from 'vitest'
import { render } from 'vitest-browser-react'
import { Text } from './index'

it('preserves inline semantics and inherits local token overrides', async () => {
  const { container } = await render(
    <p lang="en">
      <Text tone="muted" lang="fr">
        Bonjour
      </Text>
    </p>,
  )

  container.style.setProperty('--ns-muted', 'rgb(43, 53, 56)')

  const text = container.querySelector('p > span')!

  expect(text).toHaveAttribute('lang', 'fr')
  expect(getComputedStyle(text).color).toBe('rgb(43, 53, 56)')
})
