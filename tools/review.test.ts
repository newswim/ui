import { rmSync } from 'node:fs'
import { chromium, type Browser, type Page } from 'playwright'
import { preview } from 'vite'
import { beforeAll, describe, expect, it, onTestFinished } from 'vitest'
import ui from '../packages/ui/package.json'

const components = Object.keys(ui.exports).map((path) => path.slice(2))

let browser: Browser
let url: string

beforeAll(async () => {
  const server = await preview({ root: 'lab', preview: { host: '127.0.0.1', port: 0 } })

  url = server.resolvedUrls!.local[0]!

  return () => server.close()
})

beforeAll(async () => {
  rmSync('reports/screens', { recursive: true, force: true })
  browser = await chromium.launch()

  return () => browser.close()
})

async function stressPreview(page: Page) {
  const settings = page.getByRole('group', { name: 'Example settings' })

  await settings.getByRole('switch', { name: 'Dark examples' }).check()

  for (const name of ['Compact', 'RTL', '240 px']) {
    await settings.getByRole('checkbox', { name, exact: true }).check()
  }
}

describe.each(components)('%s lab preview', (name) => {
  it.each([1280, 375])('fits at %i pixels', async (width) => {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors: string[] = []

    onTestFinished(() => page.close())
    page.setDefaultTimeout(5000)
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(url + '#' + name)
    await page.getByRole('heading', { level: 1 }).waitFor()

    await page
      .locator('.sheet [data-ns="' + name + '"]')
      .first()
      .waitFor()

    if (width === 375) {
      await stressPreview(page)
    }

    await page.mouse.move(0, 0)

    await page.screenshot({
      path: 'reports/screens/' + name + '-' + width + '.png',
      fullPage: true,
      animations: 'disabled',
    })

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)

    expect(new URL(page.url()).hash.split('?')[0]).toBe('#' + name)
    expect(scrollWidth).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
  })
})

it.each([
  { scheme: 'light', width: 1280, direction: 'ltr' },
  { scheme: 'dark', width: 375, direction: 'rtl' },
])(
  'keeps the combobox popup anchored in the $scheme lab preview',
  async ({ scheme, width, direction }) => {
    const page = await browser.newPage({ viewport: { width, height: 900 } })

    onTestFinished(() => page.close())
    page.setDefaultTimeout(5000)
    await page.goto(url + '#combobox')

    if (direction === 'rtl') {
      await stressPreview(page)
    }

    const sheet = page.getByRole('region', { name: scheme + ' examples' })
    const input = sheet.getByRole('combobox', { name: 'Archive destination' })
    const list = sheet.getByRole('listbox')

    await input.press('ArrowDown')
    await list.waitFor()

    const popup = list.locator('..')
    const anchor = input.locator('..')

    await expect
      .poll(async () => (await popup.boundingBox())?.width)
      .toBeCloseTo((await anchor.boundingBox())!.width, 0)

    const bounds = (await popup.boundingBox())!
    const anchorBounds = (await anchor.boundingBox())!

    const styles = await popup.evaluate((element) => ({
      direction: getComputedStyle(element).direction,
      scheme: element.closest('[data-scheme]')?.getAttribute('data-scheme'),
      fits: element.scrollWidth <= element.clientWidth,
    }))

    expect(bounds.x).toBeCloseTo(anchorBounds.x, 0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(width)
    expect(styles).toEqual({ direction, scheme, fits: true })
    await input.and(page.locator(':focus')).waitFor()

    await page.screenshot({
      path: 'reports/screens/combobox-open-' + width + '.png',
      animations: 'disabled',
    })

    await input.press('Escape')
    await list.waitFor({ state: 'hidden' })
    await input.and(page.locator(':focus')).waitFor()
  },
)

it('preserves the dialog title and focus in the dark RTL lab preview', async () => {
  const page = await browser.newPage({ viewport: { width: 375, height: 667 } })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(5000)
  await page.goto(url + '#dialog')

  await stressPreview(page)

  const trigger = page
    .getByRole('region', { name: 'dark examples' })
    .getByRole('button', { name: 'Read the complete notes for the recording' })

  await trigger.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'Recording notes' })
  const title = dialog.getByRole('heading', { name: 'Recording notes' })

  await title.and(page.locator(':focus')).waitFor()

  const heading = await title.evaluate((element) => {
    const { color, direction, textTransform } = getComputedStyle(element)
    const popup = element.closest('[role=dialog]')!

    return { color, direction, textTransform, popupColor: getComputedStyle(popup).color }
  })

  expect(heading.color).toBe(heading.popupColor)
  expect(heading.direction).toBe('rtl')
  expect(heading.textTransform).toBe('none')

  await page.screenshot({ path: 'reports/screens/dialog-open-375.png', animations: 'disabled' })
})

it('keeps preview checkbox styles off text inputs inside the open dialog', async () => {
  const page = await browser.newPage()

  onTestFinished(() => page.close())
  page.setDefaultTimeout(5000)

  await page.goto(url + '#dialog')

  const sheet = page.getByRole('region', { name: 'light examples' })
  const trigger = sheet.getByRole('button', { name: 'Copy file name' })

  await trigger.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'File name' })
  const field = dialog.getByRole('textbox', { name: 'File name' })

  await field.and(page.locator(':focus')).waitFor()

  const fits = await field.evaluate((input) => input.scrollWidth <= input.clientWidth)

  expect(fits).toBe(true)

  await page.keyboard.press('Escape')
  await trigger.and(page.locator(':focus')).waitFor()
})

it.each([
  { scheme: 'light', width: 1280, direction: 'ltr' },
  { scheme: 'dark', width: 375, direction: 'rtl' },
])(
  'keeps the open tooltip within the viewport and theme in the $scheme lab preview',
  async ({ scheme, width, direction }) => {
    const height = 700
    const page = await browser.newPage({ viewport: { width, height } })

    onTestFinished(() => page.close())
    page.setDefaultTimeout(5000)
    await page.goto(url + '#tooltip')

    const examples = page.getByRole('region', { name: scheme + ' examples' })
    const mute = examples.getByRole('button', { name: 'Mute preview' })
    const source = examples.getByRole('checkbox', { name: 'Include source name' })
    const trigger = direction === 'ltr' ? mute : source

    const popup = examples.getByRole('tooltip', {
      name: direction === 'ltr' ? /exported file/ : /Source file/,
    })

    if (direction === 'rtl') {
      await stressPreview(page)

      await examples.evaluate((element) => {
        element.style.setProperty('--ns-surface', 'rgb(21, 32, 28)')
        element.style.setProperty('--ns-label', '600 0.9375rem/1.4 serif')
      })

      await mute.press('Tab')
      await source.and(page.locator(':focus')).waitFor()
    } else {
      await mute.hover()
    }

    await popup.waitFor()

    await expect
      .poll(() => trigger.getAttribute('aria-describedby'))
      .toBe(await popup.getAttribute('id'))

    const bounds = (await popup.boundingBox())!

    const styles = await popup.evaluate((element) => ({
      direction: getComputedStyle(element).direction,
      background: getComputedStyle(element).backgroundColor,
      font: getComputedStyle(element).fontFamily,
      fits: element.scrollWidth <= element.clientWidth,
    }))

    expect(bounds.x).toBeGreaterThanOrEqual(0)
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(width)
    expect(bounds.y).toBeGreaterThanOrEqual(0)
    expect(bounds.y + bounds.height).toBeLessThanOrEqual(height)
    expect(styles.fits).toBe(true)
    expect(styles.direction).toBe(direction)
    expect(styles.background).toBe(direction === 'ltr' ? 'rgb(255, 255, 255)' : 'rgb(21, 32, 28)')

    if (direction === 'rtl') {
      expect(styles.font).toBe('serif')
    }

    await page.screenshot({
      path: 'reports/screens/tooltip-open-' + width + '.png',
      animations: 'disabled',
    })

    await page.keyboard.press('Escape')
    await popup.waitFor({ state: 'hidden' })

    if (direction === 'rtl') {
      await source.and(page.locator(':focus')).waitFor()
    }
  },
)

it('keeps site and example themes independent through search, navigation and reload', async () => {
  const page = await browser.newPage({
    colorScheme: 'light',
    permissions: ['clipboard-read', 'clipboard-write'],
  })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(4000)
  await page.goto(url + '#button')

  const site = page.locator('html')
  const sheet = page.locator('.sheet')
  const siteToggle = page.getByRole('button', { name: 'Dark site theme' })
  const exampleToggle = page.getByRole('switch', { name: 'Dark examples' })

  await siteToggle.click()

  expect(await site.getAttribute('data-scheme')).toBe('dark')
  expect(await sheet.getAttribute('data-scheme')).toBe('light')

  await exampleToggle.check()
  await siteToggle.click()
  await page.getByRole('checkbox', { name: 'Compact', exact: true }).check()
  await page.keyboard.press('Control+k')

  const search = page.getByRole('combobox', { name: 'Search docs' })

  await search.and(page.locator(':focus')).waitFor()
  await search.fill('combo')
  await page.getByRole('option', { name: 'Combobox' }).waitFor()
  await search.press('Enter')
  await page.getByRole('heading', { level: 1, name: 'Combobox' }).waitFor()
  await page.reload()

  await page.getByRole('region', { name: 'dark examples' }).waitFor()
  expect(await site.getAttribute('data-scheme')).toBe('light')
  expect(await sheet.getAttribute('data-density')).toBe('compact')

  await page.getByRole('button', { name: 'Copy', exact: true }).click()
  await page.getByText('Copied', { exact: true }).waitFor()

  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    await page.locator('pre code').innerText(),
  )

  await page.setViewportSize({ width: 375, height: 750 })
  await page.getByRole('button', { name: 'Open navigation' }).click()

  const menu = page.getByRole('dialog', { name: 'Documentation' })

  await menu.getByRole('link', { name: 'Typography' }).click()
  await page.getByRole('heading', { level: 1, name: 'Typography' }).waitFor()
  await menu.waitFor({ state: 'hidden' })
  await page.goBack()
  await page.getByRole('region', { name: 'dark examples' }).waitFor()
})

it('distinguishes hover and press on enabled buttons and leaves disabled buttons alone', async () => {
  const page = await browser.newPage()

  onTestFinished(() => page.close())
  page.setDefaultTimeout(3000)
  await page.goto(url + '#button')

  for (const name of ['Save changes', 'Cancel', 'Unavailable']) {
    const button = page.getByRole('button', { name })

    function appearance() {
      return button.evaluate((element) => {
        const { backgroundColor, cursor, textDecorationLine } = getComputedStyle(element)

        return { backgroundColor, cursor, textDecorationLine }
      })
    }

    await page.mouse.move(0, 0)

    const rest = await appearance()

    await button.hover()

    const hover = await appearance()

    await page.mouse.down()

    const pressed = await appearance()

    await page.mouse.up()

    expect(await appearance()).toEqual(hover)

    if (name === 'Unavailable') {
      expect(hover.cursor).toBe('not-allowed')
      expect(hover).toEqual(rest)
      expect(pressed).toEqual(rest)
    } else {
      expect(hover.cursor).toBe('pointer')
      expect(hover.textDecorationLine).toBe('none')
      expect(new Set([rest, hover, pressed].map((state) => state.backgroundColor)).size).toBe(3)
    }
  }
})

it('keeps Checkbox feedback on the indicator while the full target responds', async () => {
  const page = await browser.newPage()

  onTestFinished(() => page.close())
  page.setDefaultTimeout(3000)
  await page.goto(url + '#checkbox?theme=dark')

  const checkbox = page.locator('.sheet').getByRole('checkbox', { name: 'Include captions' })

  function appearance() {
    return checkbox.evaluate((element) => {
      const indicator = getComputedStyle(element, '::before')

      return {
        target: getComputedStyle(element).backgroundColor,
        fill: indicator.backgroundColor,
        shadow: indicator.boxShadow,
      }
    })
  }

  await checkbox.waitFor()

  const rest = await appearance()

  await checkbox.hover({ position: { x: 2, y: 2 } })

  const hover = await appearance()

  await page.mouse.down()

  const pressed = await appearance()

  await page.mouse.up()

  expect(await checkbox.isChecked()).toBe(true)
  expect(hover.target).toBe(rest.target)
  expect(pressed.target).toBe(rest.target)
  expect(new Set([rest.shadow, hover.shadow, pressed.shadow]).size).toBe(3)

  const checked = await appearance()

  await page.mouse.move(0, 0)

  expect(checked.fill).toBe((await appearance()).fill)
})

it('opens the source hint over both the text and checkbox with one activation', async () => {
  const page = await browser.newPage()

  onTestFinished(() => page.close())
  page.setDefaultTimeout(2500)
  await page.goto(url + '#tooltip')

  const label = page.getByText('Include source name', { exact: true })
  const source = page.getByRole('checkbox', { name: 'Include source name' })
  const popup = page.getByRole('tooltip')

  await label.hover()
  await popup.waitFor()
  expect(await source.getAttribute('aria-describedby')).toBe(await popup.getAttribute('id'))

  await label.click()
  expect(await source.isChecked()).toBe(true)

  await page.mouse.move(0, 0)
  await popup.waitFor({ state: 'hidden' })
  await source.hover()
  await popup.waitFor()
  await source.click()
  expect(await source.isChecked()).toBe(false)
})

it('follows the browser until a theme is chosen or shared', async () => {
  const page = await browser.newPage({ colorScheme: 'dark' })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(3000)
  await page.goto(url + '#button')

  const schemes = () =>
    page
      .locator('html, .sheet')
      .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-scheme')))

  await expect.poll(schemes).toEqual(['dark', 'dark'])

  await page.getByRole('link', { name: 'Tooltip', exact: true }).click()
  await page.getByRole('heading', { name: 'Tooltip', level: 1 }).waitFor()
  await page.emulateMedia({ colorScheme: 'light' })

  await expect.poll(schemes).toEqual(['light', 'light'])

  await page.goto(url + '#button?theme=dark')
  await expect.poll(schemes).toEqual(['light', 'dark'])

  await page.getByRole('switch', { name: 'Dark examples' }).uncheck()
  await page.goto(url + '#dialog')
  await page.emulateMedia({ colorScheme: 'dark' })
  await expect.poll(schemes).toEqual(['dark', 'light'])
})

it('highlights TSX, shell and CSS in both themes without changing the copied source', async () => {
  const page = await browser.newPage({ permissions: ['clipboard-read', 'clipboard-write'] })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(3000)

  for (const slug of ['button', 'installation', 'theming', 'composition', 'spacing']) {
    await page.goto(url + '#' + slug)
    await page.getByRole('heading', { name: slug, level: 1 }).waitFor()

    for (const sample of await page.locator('.sample').all()) {
      const code = sample.locator('code')
      const text = await code.innerText()

      for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme })
        await page.locator('html[data-scheme="' + colorScheme + '"]').waitFor()

        const colors = await code.evaluate((node) =>
          [node, ...node.querySelectorAll('span')].map(
            (element) => getComputedStyle(element).color,
          ),
        )

        expect(new Set(colors).size).toBeGreaterThan(1)
      }

      await sample.getByRole('button').click()
      await sample.getByText('Copied', { exact: true }).waitFor()
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text)
    }
  }
})

it('uses the public checkboxes for preview settings and keeps them independent of the examples', async () => {
  const page = await browser.newPage({ colorScheme: 'light' })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(4000)
  await page.goto(url + '#checkbox?theme=dark')

  const settings = page.getByRole('group', { name: 'Example settings' })
  const theme = settings.getByRole('switch', { name: 'Dark examples' })
  const sheet = page.getByRole('region', { name: 'dark examples' })

  await theme.waitFor()
  expect(await settings.locator('label[data-ns="label"]').count()).toBe(4)
  expect(await settings.getByRole('checkbox').count()).toBe(3)

  expect(
    await settings.getByRole('checkbox').and(page.locator('[data-ns="checkbox"]')).count(),
  ).toBe(3)

  await theme.press('Tab')

  for (const name of ['Compact', 'RTL', '240 px']) {
    const option = settings.getByRole('checkbox', { name, exact: true })

    await option.and(page.locator(':focus')).waitFor()
    await page.keyboard.press('Space')
    expect(await option.isChecked()).toBe(true)
    await page.keyboard.press('Tab')
  }

  expect(await sheet.getAttribute('data-density')).toBe('compact')
  expect(await sheet.getAttribute('dir')).toBe('rtl')

  expect(
    await sheet
      .locator('.narrow')
      .first()
      .evaluate((node) => node.clientWidth),
  ).toBe(240)

  expect(await page.locator('html').getAttribute('data-scheme')).toBe('light')

  await page.reload()
  await settings.getByText('Compact', { exact: true }).click()

  expect(await sheet.getAttribute('data-density')).toBe('default')
  expect(await settings.getByRole('checkbox', { name: 'RTL' }).isChecked()).toBe(true)
  expect(await settings.getByRole('checkbox', { name: '240 px' }).isChecked()).toBe(true)
  expect(new URL(page.url()).hash).toBe('#checkbox?theme=dark&rtl=1&narrow=1')
})

it('uses Switch for the example theme without changing the site theme or moving focus', async () => {
  const page = await browser.newPage({
    colorScheme: 'light',
    viewport: { width: 375, height: 800 },
  })

  onTestFinished(() => page.close())
  page.setDefaultTimeout(4000)
  await page.goto(url + '#button?rtl=1')

  const settings = page.getByRole('group', { name: 'Example settings' })
  const theme = settings.getByRole('switch', { name: 'Dark examples' })

  expect(await theme.getAttribute('data-ns')).toBe('switch')

  await theme.press('Space')
  await theme.and(page.locator(':focus')).waitFor()
  expect(await theme.isChecked()).toBe(true)
  expect(await page.locator('html').getAttribute('data-scheme')).toBe('light')
  expect(await page.getByRole('region', { name: 'dark examples' }).getAttribute('dir')).toBe('rtl')
  expect(new URL(page.url()).hash).toBe('#button?theme=dark&rtl=1')

  await settings.getByText('Dark', { exact: true }).click()
  expect(await theme.isChecked()).toBe(false)
  expect(new URL(page.url()).hash).toBe('#button?theme=light&rtl=1')
})
