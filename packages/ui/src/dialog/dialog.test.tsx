import '@newswim/foundations/tokens.css'
import axe from 'axe-core'
import { createRef, useRef, useState } from 'react'
import { expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Button } from '../button'
import { Dialog } from './index'

it('opens by keyboard, names the modal, contains focus and restores it on Escape', async () => {
  const onOpenChange = vi.fn()
  const popupRef = createRef<HTMLDivElement>()

  const view = await render(
    <Dialog.Root onOpenChange={onOpenChange}>
      <Dialog.Trigger>View recording details</Dialog.Trigger>
      <button type="button">Outside action</button>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup ref={popupRef}>
          <Dialog.Title>Recording details</Dialog.Title>
          <Dialog.Description>Review the recording before exporting it.</Dialog.Description>
          <button type="button">Preview</button>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>,
  )

  const trigger = view.getByRole('button', { name: 'View recording details' })
  const popup = page.getByRole('dialog', { name: 'Recording details' })

  await expect.element(popup).not.toBeInTheDocument()

  ;(trigger.element() as HTMLElement).focus()
  await userEvent.keyboard('{Enter}')

  await expect.element(popup).toBeVisible()

  await expect
    .element(popup)
    .toHaveAccessibleDescription('Review the recording before exporting it.')

  expect(popupRef.current).toBe(popup.element())
  expect(view.container.contains(popup.element())).toBe(false)

  expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(
    true,
    expect.objectContaining({ reason: 'trigger-press' }),
  )

  const first = popup.getByRole('button', { name: 'Preview' })
  const last = popup.getByRole('button', { name: 'Done' })

  await expect.element(first).toHaveFocus()

  await userEvent.tab({ shift: true })

  await expect.element(last).toHaveFocus()

  await userEvent.tab()

  await expect.element(first).toHaveFocus()

  await userEvent.keyboard('{Escape}')

  await expect.element(popup).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'escape-key' }),
  )
})

it('allows a controlled dialog to require explicit dismissal', async () => {
  const onOpenChange = vi.fn()

  function Controlled() {
    const [open, setOpen] = useState(false)

    return (
      <Dialog.Root
        open={open}
        disablePointerDismissal
        onOpenChange={(nextOpen, details) => {
          onOpenChange(nextOpen, details)
          setOpen(nextOpen)
        }}
      >
        <Dialog.Trigger>Review export</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Export settings</Dialog.Title>
            <Dialog.Close>Done</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    )
  }

  const view = await render(<Controlled />)
  const trigger = view.getByRole('button', { name: 'Review export' })
  const popup = page.getByRole('dialog', { name: 'Export settings' })

  await trigger.click()

  await expect.element(popup).toBeVisible()

  await page.elementLocator(document.documentElement).click({ position: { x: 5, y: 5 } })

  await expect.element(popup).toBeVisible()
  expect(onOpenChange).toHaveBeenCalledTimes(1)

  await popup.getByRole('button', { name: 'Done' }).click()

  await expect.element(popup).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'close-press' }),
  )
})

it('composes one trigger, keeps a disabled trigger inert and dismisses on outside press', async () => {
  const onClick = vi.fn()
  const ref = createRef<HTMLButtonElement>()

  const view = await render(
    <Dialog.Root>
      <Dialog.Trigger disabled>Unavailable</Dialog.Trigger>
      <Dialog.Trigger ref={ref} render={<Button variant="outline" onClick={onClick} />}>
        Open details
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Details</Dialog.Title>
          <Dialog.Close>Close</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>,
  )

  const disabled = view.getByRole('button', { name: 'Unavailable' })
  const trigger = view.getByRole('button', { name: 'Open details' })
  const popup = page.getByRole('dialog', { name: 'Details' })

  expect(view.container.querySelectorAll('button')).toHaveLength(2)
  expect(ref.current).toBe(trigger.element())
  await expect.element(trigger).toHaveAttribute('data-variant', 'outline')

  await expect.element(disabled).toBeDisabled()

  ;(disabled.element() as HTMLButtonElement).click()

  await expect.element(popup).not.toBeInTheDocument()

  await trigger.click()

  await expect.element(popup).toBeVisible()
  expect(onClick).toHaveBeenCalledOnce()

  await page.elementLocator(document.documentElement).click({ position: { x: 5, y: 5 } })

  await expect.element(popup).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()
})

it('keeps portaled content in its dark RTL scope and scrolls at a narrow viewport', async () => {
  function Themed() {
    const container = useRef<HTMLDivElement>(null)
    const title = useRef<HTMLHeadingElement>(null)

    return (
      <div data-scheme="light">
        <div data-scheme="dark" data-density="compact" dir="rtl" ref={container}>
          <Dialog.Root>
            <Dialog.Trigger>Open notes</Dialog.Trigger>
            <Dialog.Portal container={container}>
              <Dialog.Backdrop />
              <Dialog.Popup initialFocus={title}>
                <Dialog.Title ref={title} tabIndex={-1}>
                  Recording notes
                </Dialog.Title>
                <Dialog.Description>Notes for the next review.</Dialog.Description>
                <p>{'UnbrokenFilename'.repeat(20)}</p>
                <p>{'A section of the recording needs a second listen. '.repeat(25)}</p>
                <Dialog.Close>Done</Dialog.Close>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    )
  }

  await page.viewport(240, 320)

  const view = await render(<Themed />)

  const scope = view.container.querySelector<HTMLElement>('[data-density="compact"]')!

  scope.style.setProperty('--ns-surface', 'rgb(21, 32, 28)')
  scope.style.setProperty('--ns-control-height', '36px')
  scope.style.setProperty('--ns-body', '400 1rem/1.5 serif')
  scope.style.setProperty('--ns-title-size', '18px')
  scope.style.setProperty('--ns-title-line-height', '1.5')
  scope.style.setProperty('--ns-strong-weight', '700')
  scope.style.setProperty('--ns-space-sm', '10px')
  scope.style.setProperty('--ns-shadow-modal', 'none')

  await view.getByRole('button', { name: 'Open notes' }).click()

  const popup = page.getByRole('dialog', { name: 'Recording notes' })
  const dialog = popup.element()

  await expect.element(popup).toBeVisible()

  const heading = popup.getByRole('heading', { name: 'Recording notes' })

  await expect.element(heading).toHaveFocus()

  const titleStyle = getComputedStyle(heading.element())

  expect(titleStyle.fontFamily).toBe('serif')
  expect(titleStyle.fontSize).toBe('18px')
  expect(titleStyle.lineHeight).toBe('27px')
  expect(titleStyle.fontWeight).toBe('700')
  expect(titleStyle.marginBlockEnd).toBe('10px')

  expect(getComputedStyle(dialog).boxShadow).toBe('none')
  expect(dialog.closest('[data-scheme]')?.getAttribute('data-scheme')).toBe('dark')
  expect(getComputedStyle(dialog).direction).toBe('rtl')
  expect(getComputedStyle(dialog).backgroundColor).toBe('rgb(21, 32, 28)')

  expect(getComputedStyle(popup.getByRole('button', { name: 'Done' }).element()).minBlockSize).toBe(
    '36px',
  )

  expect(dialog.scrollWidth).toBeLessThanOrEqual(dialog.clientWidth)
  expect(dialog.scrollHeight).toBeGreaterThan(dialog.clientHeight)

  const { left, right, top, bottom } = dialog.getBoundingClientRect()

  expect(left).toBeGreaterThan(0)
  expect(right).toBeLessThan(240)
  expect(top).toBeGreaterThan(0)
  expect(bottom).toBeLessThan(320)

  const { violations } = await axe.run(dialog, {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
  })

  expect(violations.map(({ id }) => id)).toEqual([])

  await popup.getByRole('button', { name: 'Done' }).click()

  await expect.element(popup).not.toBeInTheDocument()
})
