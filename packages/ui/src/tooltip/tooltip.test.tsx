import '@newswim/foundations/tokens.css'
import axe from 'axe-core'
import { createRef, useState } from 'react'
import { expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Button } from '../button'
import { Dialog } from '../dialog'
import { Tooltip } from './index'

const description = 'The original file stays in the archive.'

function RecordingHint() {
  return (
    <Tooltip.Portal>
      <Tooltip.Positioner>
        <Tooltip.Popup>{description}</Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  )
}

it('describes a composed control, preserves its activation and keeps the surrounding tab order', async () => {
  const activate = vi.fn()
  const ref = createRef<HTMLButtonElement>()
  const triggerRef = createRef<HTMLButtonElement>()

  const view = await render(
    <>
      <button type="button">Previous recording</button>
      <p id="queue-help">Updates the current queue.</p>
      <Tooltip.Root>
        <Tooltip.Trigger
          ref={triggerRef}
          render={
            <Button ref={ref} variant="outline" onClick={activate} aria-describedby="queue-help" />
          }
        >
          Remove from queue
        </Tooltip.Trigger>
        <RecordingHint />
      </Tooltip.Root>
      <button type="button">Next recording</button>
    </>,
  )

  const previous = view.getByRole('button', { name: 'Previous recording' })
  const trigger = view.getByRole('button', { name: 'Remove from queue' })
  const next = view.getByRole('button', { name: 'Next recording' })
  const popup = page.getByRole('tooltip')

  expect(view.container.querySelectorAll('button')).toHaveLength(3)
  expect(ref.current).toBe(trigger.element())
  expect(triggerRef.current).toBe(trigger.element())
  await expect.element(trigger).toHaveAttribute('data-variant', 'outline')

  await expect
    .element(trigger)
    .toHaveAccessibleDescription('Updates the current queue. ' + description)

  await expect.element(popup).not.toBeInTheDocument()

  ;(previous.element() as HTMLElement).focus()
  await userEvent.tab()

  await expect.element(trigger).toHaveFocus()
  await expect.element(popup).toHaveTextContent(description)

  await expect
    .element(trigger)
    .toHaveAccessibleDescription('Updates the current queue. ' + description)

  expect(view.container.contains(popup.element())).toBe(false)

  const { violations } = await axe.run(popup.element(), {
    runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
  })

  expect(violations.map(({ id }) => id)).toEqual([])

  await userEvent.keyboard('{Escape}')

  await expect.element(popup).not.toBeInTheDocument()
  await expect.element(trigger).toHaveFocus()

  await userEvent.keyboard('{Enter}')

  expect(activate).toHaveBeenCalledOnce()

  await userEvent.tab()

  await expect.element(next).toHaveFocus()

  await userEvent.tab({ shift: true })

  await expect.element(trigger).toHaveFocus()
  await expect.element(popup).toBeVisible()

  await userEvent.tab({ shift: true })

  await expect.element(previous).toHaveFocus()
  await expect.element(popup).not.toBeInTheDocument()
})

it.each([
  { part: 'trigger', trigger: <Button aria-describedby={undefined} />, popup: <span /> },
  { part: 'popup', trigger: <Button />, popup: <span id="custom" /> },
])('keeps the description connected when composing the $part', async ({ trigger, popup }) => {
  const view = await render(
    <Tooltip.Root>
      <Tooltip.Trigger render={trigger}>Remove from queue</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup render={popup}>{description}</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>,
  )

  await expect.element(view.getByRole('button')).toHaveAccessibleDescription(description)
})

it('dismisses the hint before the enclosing dialog and restores focus', async () => {
  const view = await render(
    <Dialog.Root>
      <Dialog.Trigger>Edit queue</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Queue</Dialog.Title>
          <Tooltip.Root>
            <Tooltip.Trigger>Remove from queue</Tooltip.Trigger>
            <RecordingHint />
          </Tooltip.Root>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>,
  )

  const edit = view.getByRole('button', { name: 'Edit queue' })
  const dialog = page.getByRole('dialog')
  const hint = page.getByRole('tooltip')

  await userEvent.tab()
  await expect.element(edit).toHaveFocus()

  await userEvent.keyboard('{Enter}')
  await expect.element(hint).toBeVisible()

  await userEvent.keyboard('{Escape}')

  await expect.element(hint).not.toBeInTheDocument()
  await expect.element(dialog.getByRole('button', { name: 'Remove from queue' })).toHaveFocus()

  await userEvent.keyboard('{Escape}')

  await expect.element(dialog).not.toBeInTheDocument()
  await expect.element(edit).toHaveFocus()
})

it('opens on mouse hover, stays open while hovered and closes when the pointer leaves', async () => {
  const view = await render(
    <>
      <button type="button">Previous recording</button>
      <Tooltip.Root>
        <Tooltip.Trigger delay={0}>Remove from queue</Tooltip.Trigger>
        <RecordingHint />
      </Tooltip.Root>
    </>,
  )

  const trigger = view.getByRole('button', { name: 'Remove from queue' })
  const popup = page.getByRole('tooltip')

  await trigger.hover()

  await expect.element(popup).toBeVisible()

  await popup.hover()

  await expect.element(popup).toBeVisible()

  await view.getByRole('button', { name: 'Previous recording' }).hover()

  await expect.element(popup).not.toBeInTheDocument()
})

it('can suppress the hint and lets the caller control the open state', async () => {
  const onOpenChange = vi.fn()

  function Controlled() {
    const [open, setOpen] = useState(false)

    return (
      <>
        <Tooltip.Root disabled>
          <Tooltip.Trigger delay={0}>Read notes</Tooltip.Trigger>
          <RecordingHint />
        </Tooltip.Root>
        <Tooltip.Root
          open={open}
          onOpenChange={(nextOpen, details) => {
            onOpenChange(nextOpen, details)
            setOpen(nextOpen)
          }}
        >
          <Tooltip.Trigger>Remove from queue</Tooltip.Trigger>
          <RecordingHint />
        </Tooltip.Root>
      </>
    )
  }

  const view = await render(<Controlled />)
  const disabled = view.getByRole('button', { name: 'Read notes' })
  const enabled = view.getByRole('button', { name: 'Remove from queue' })
  const popup = page.getByRole('tooltip')

  await userEvent.tab()

  await expect.element(disabled).toHaveFocus()
  await expect.element(popup).not.toBeInTheDocument()

  await disabled.hover()

  await expect.element(popup).not.toBeInTheDocument()

  await userEvent.tab()

  await expect.element(enabled).toHaveFocus()
  await expect.element(popup).toBeVisible()

  expect(onOpenChange).toHaveBeenLastCalledWith(
    true,
    expect.objectContaining({ reason: 'trigger-focus' }),
  )

  await userEvent.keyboard('{Escape}')

  await expect.element(enabled).toHaveFocus()
  await expect.element(popup).not.toBeInTheDocument()

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'escape-key' }),
  )
})
