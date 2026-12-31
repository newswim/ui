import { rmSync } from 'node:fs'
import { chromium, type Browser } from 'playwright'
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

describe.each(components)('%s lab preview', (name) => {
  it.each([1280, 375])('fits at %i pixels', async (width) => {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors: string[] = []

    onTestFinished(() => page.close())
    page.setDefaultTimeout(5000)
    page.on('pageerror', (error) => errors.push(error.message))

    await page.goto(url + '#' + name)
    await page.locator('nav [aria-current=page]').waitFor()

    await page
      .locator('main [data-ns="' + name + '"]')
      .first()
      .waitFor()

    if (width === 375) {
      for (const label of ['Compact', 'RTL', '240 px']) {
        await page.getByLabel(label, { exact: true }).check()
      }
    }

    await page.mouse.move(0, 0)

    await page.screenshot({
      path: 'reports/screens/' + name + '-' + width + '.png',
      fullPage: true,
      animations: 'disabled',
    })

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)

    expect(new URL(page.url()).hash).toBe('#' + name)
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
      for (const label of ['Compact', 'RTL', '240 px']) {
        await page.getByLabel(label, { exact: true }).check()
      }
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

  for (const label of ['Compact', 'RTL', '240 px']) {
    await page.getByLabel(label, { exact: true }).check()
  }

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
