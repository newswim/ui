import '@newswim/foundations/tokens.css'
import axe from 'axe-core'
import { createRef, useRef, useState } from 'react'
import { expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Combobox } from './index'

const formats = [
  { value: 'flac', label: 'FLAC' },
  { value: 'wav', label: 'Waveform Audio' },
  { value: 'mp3', label: 'MP3' },
]

type Format = (typeof formats)[number]

function FormatOptions() {
  return (
    <Combobox.Positioner>
      <Combobox.Popup>
        <Combobox.Empty>No formats found.</Combobox.Empty>
        <Combobox.List>
          {(item: Format) => (
            <Combobox.Item key={item.value} value={item} disabled={item.value === 'mp3'}>
              {item.label}
            </Combobox.Item>
          )}
        </Combobox.List>
      </Combobox.Popup>
    </Combobox.Positioner>
  )
}

it('filters and selects by keyboard, forwarding the input ref and submitting the selected value', async () => {
  const inputRef = createRef<HTMLInputElement>()
  const onValueChange = vi.fn()
  const onSubmit = vi.fn()

  function Controlled() {
    const [value, setValue] = useState<Format | null>(null)

    return (
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(new FormData(event.currentTarget).get('format'))
        }}
      >
        <label htmlFor="export-format">Export format</label>
        <Combobox.Root<Format>
          name="format"
          items={formats}
          value={value}
          onValueChange={(next, details) => {
            onValueChange(next, details)
            setValue(next)
          }}
        >
          <Combobox.Input id="export-format" ref={inputRef} render={<input data-composed="" />} />
          <Combobox.Portal>
            <FormatOptions />
          </Combobox.Portal>
        </Combobox.Root>
        <button type="submit">Export</button>
      </form>
    )
  }

  const view = await render(<Controlled />)
  const input = view.getByRole('combobox', { name: 'Export format' })
  const list = page.getByRole('listbox')

  expect(inputRef.current).toBe(input.element())
  await expect.element(input).toHaveAttribute('data-composed')

  inputRef.current!.focus()
  await userEvent.keyboard('wave')

  const option = list.getByRole('option', { name: 'Waveform Audio' })

  await expect.element(option).toBeVisible()
  await expect.element(list.getByRole('option', { name: 'FLAC' })).not.toBeInTheDocument()
  await expect.element(input).toHaveAttribute('aria-controls', list.element().id)
  expect(view.container.contains(list.element())).toBe(false)

  await userEvent.keyboard('{ArrowDown}')

  await expect.element(input).toHaveFocus()
  await expect.element(input).toHaveAttribute('aria-activedescendant', option.element().id)
  await expect.element(option).toHaveAttribute('data-highlighted')

  await userEvent.keyboard('{Enter}')

  await expect.element(list).not.toBeInTheDocument()
  await expect.element(input).toHaveValue('Waveform Audio')
  await expect.element(input).toHaveFocus()

  expect(onValueChange).toHaveBeenCalledExactlyOnceWith(
    formats[1],
    expect.objectContaining({ reason: 'item-press' }),
  )

  expect(onSubmit).not.toHaveBeenCalled()

  await view.getByRole('button', { name: 'Export' }).click()

  expect(onSubmit).toHaveBeenCalledExactlyOnceWith('wav')
})

it('announces an empty result and closes on Escape or an outside press', async () => {
  const onOpenChange = vi.fn()

  const view = await render(
    <>
      <button type="button">Outside action</button>
      <Combobox.Root items={formats} onOpenChange={onOpenChange}>
        <Combobox.InputGroup>
          <Combobox.Input aria-label="Export format" />
          <Combobox.Trigger aria-label="Show formats">Show</Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <FormatOptions />
        </Combobox.Portal>
      </Combobox.Root>
    </>,
  )

  const input = view.getByRole('combobox')
  const trigger = view.getByRole('button', { name: 'Show formats' })
  const list = page.getByRole('listbox')
  const status = page.getByRole('status')

  await trigger.click()

  await expect.element(input).toHaveFocus()
  await expect.element(list).toBeVisible()
  await expect.element(list.getByRole('option', { name: 'MP3' })).toBeDisabled()

  await userEvent.keyboard('unknown')

  await expect.element(status).toHaveTextContent('No formats found.')
  await expect.element(status).toHaveAttribute('aria-live', 'polite')
  await expect.element(list.getByRole('option')).not.toBeInTheDocument()

  await userEvent.keyboard('{Escape}')

  await expect.element(input).toHaveAttribute('aria-expanded', 'false')
  await expect.element(input).toHaveFocus()

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'escape-key' }),
  )

  await trigger.click()
  await expect.element(input).toHaveAttribute('aria-expanded', 'true')
  await view.getByText('Outside action', { exact: true }).click()

  await expect.element(input).toHaveAttribute('aria-expanded', 'false')

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'outside-press' }),
  )
})

it('keeps a disabled combobox inert', async () => {
  const onOpenChange = vi.fn()

  const view = await render(
    <Combobox.Root items={formats} disabled onOpenChange={onOpenChange}>
      <Combobox.InputGroup>
        <Combobox.Input aria-label="Export format" />
        <Combobox.Trigger aria-label="Show formats">Show</Combobox.Trigger>
      </Combobox.InputGroup>
      <Combobox.Portal>
        <FormatOptions />
      </Combobox.Portal>
    </Combobox.Root>,
  )

  const input = view.getByRole('combobox')
  const trigger = view.getByRole('button', { name: 'Show formats' })

  await expect.element(input).toBeDisabled()

  await expect.element(trigger).toBeDisabled()

  ;(trigger.element() as HTMLButtonElement).click()

  await expect.element(input).toHaveAttribute('aria-expanded', 'false')
  expect(onOpenChange).not.toHaveBeenCalled()
})

it('anchors a scrollable popup inside a compact RTL theme with long labels', async () => {
  const destinations = [
    'LongDestinationWithoutSpaces'.repeat(5),
    ...Array.from({ length: 20 }, (_, index) => `Archive ${index + 1}`),
  ]

  function Themed() {
    const scope = useRef<HTMLDivElement>(null)

    return (
      <div data-scheme="light" style={{ padding: 12 }}>
        <div ref={scope} dir="rtl" data-scheme="dark" data-density="compact">
          <Combobox.Root items={destinations} defaultValue={destinations[0]}>
            <Combobox.Input aria-label="Destination" />
            <Combobox.Portal container={scope}>
              <Combobox.Positioner>
                <Combobox.Popup>
                  <Combobox.List>
                    {(item: string) => (
                      <Combobox.Item key={item} value={item}>
                        {item}
                      </Combobox.Item>
                    )}
                  </Combobox.List>
                </Combobox.Popup>
              </Combobox.Positioner>
            </Combobox.Portal>
          </Combobox.Root>
        </div>
      </div>
    )
  }

  await page.viewport(240, 320)

  const view = await render(<Themed />)
  const scope = view.container.querySelector<HTMLElement>('[data-density="compact"]')!

  scope.style.setProperty('--ns-surface', 'rgb(21, 32, 28)')
  scope.style.setProperty('--ns-control-height', '36px')

  const input = view.getByRole('combobox', { name: 'Destination' })

  await input.click()

  const list = page.getByRole('listbox')
  const selected = list.getByRole('option', { name: destinations[0]!, exact: true })

  await expect.element(selected).toHaveAttribute('aria-selected', 'true')

  const popup = list.element().closest<HTMLElement>('[data-part="popup"]')!
  const { left, right, bottom, width } = popup.getBoundingClientRect()

  expect(popup.closest('[data-scheme]')).toBe(scope)
  expect(getComputedStyle(popup).direction).toBe('rtl')
  expect(getComputedStyle(popup).backgroundColor).toBe('rgb(21, 32, 28)')
  expect(getComputedStyle(selected.element()).minBlockSize).toBe('36px')
  expect(width).toBeCloseTo(input.element().getBoundingClientRect().width, 0)
  expect(left).toBeGreaterThan(0)
  expect(right).toBeLessThan(240)
  expect(bottom).toBeLessThanOrEqual(320)
  expect(popup.scrollWidth).toBeLessThanOrEqual(popup.clientWidth)
  expect(popup.scrollHeight).toBeGreaterThan(popup.clientHeight)

  const { violations } = await axe.run(scope, {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
  })

  expect(violations.map(({ id }) => id)).toEqual([])
})
