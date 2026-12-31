import assert from 'node:assert/strict'
import { rmSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'
import ui from '../packages/ui/package.json' with { type: 'json' }

const server = await preview({ root: 'lab', preview: { host: '127.0.0.1', port: 0 } })
try {
  const url = server.resolvedUrls!.local[0]!
  const browser = await chromium.launch()
  try {
    const page = await browser.newPage()
    page.setDefaultTimeout(5000)
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    rmSync('reports/screens', { recursive: true, force: true })
    for (const path of Object.keys(ui.exports)) {
      const component = path.slice(2)
      await page.goto(url + '?case=' + component + '#' + component)
      const current = page.locator('nav [aria-current=page]')
      await current.waitFor()
      assert.equal(await page.evaluate(() => location.hash), '#' + component)
      await page
        .locator('main [data-ns="' + component + '"]')
        .first()
        .waitFor()
      for (const width of [1280, 375]) {
        await page.setViewportSize({ width, height: 900 })
        if (width === 375) {
          for (const name of ['Compact', 'RTL', '240 px'])
            await page.getByLabel(name, { exact: true }).check()
        }
        await page.mouse.move(0, 0)
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          component + ' overflow at ' + width,
        )
        await page.screenshot({
          path: 'reports/screens/' + component + '-' + width + '.png',
          fullPage: true,
          animations: 'disabled',
        })
      }
    }
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
} finally {
  await server.close()
}
