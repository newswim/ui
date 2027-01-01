import '@newswim/foundations/tokens.css'
import { createRef } from 'react'
import { it, expect, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Switch } from './index'

it('toggles once per Space press or label click and forwards the focusable input', async () => {
  const onCheckedChange = vi.fn()
  const ref = createRef<HTMLInputElement>()

  const view = await render(
    <>
      <button type="button">Previous setting</button>
      <label>
        <Switch ref={ref} defaultChecked onCheckedChange={onCheckedChange} />
        Email notifications
      </label>
      <button type="button">Next setting</button>
    </>,
  )

  const control = view.getByRole('switch', { name: 'Email notifications' })

  await expect.element(control).toBeChecked()
  expect(view.container.querySelectorAll('input')).toHaveLength(1)
  expect(ref.current).toBe(control.element())

  view.getByRole('button', { name: 'Previous setting' }).element().focus()
  await userEvent.tab()

  await expect.element(control).toHaveFocus()
  expect(getComputedStyle(ref.current!, '::before').outlineStyle).toBe('solid')

  await userEvent.keyboard(' ')

  await expect.element(control).not.toBeChecked()
  expect(onCheckedChange).toHaveBeenCalledOnce()
  expect(onCheckedChange.mock.calls[0]?.[0]).toBe(false)

  await view.getByText('Email notifications').click()

  await expect.element(control).toBeChecked()
  expect(onCheckedChange).toHaveBeenCalledTimes(2)
  expect(onCheckedChange.mock.calls[1]?.[0]).toBe(true)

  await userEvent.tab()

  await expect.element(view.getByRole('button', { name: 'Next setting' })).toHaveFocus()
})

it('reports controlled changes and follows the owner’s checked value', async () => {
  const onCheckedChange = vi.fn()

  const control = (checked: boolean) => (
    <>
      <label htmlFor="live-status">Share live status</label>
      <Switch
        id="live-status"
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-describedby="live-status-help"
      />
      <p id="live-status-help">Your team can see when you are available.</p>
    </>
  )

  const view = await render(control(false))
  const toggle = view.getByRole('switch', { name: 'Share live status' })

  await expect
    .element(toggle)
    .toHaveAccessibleDescription('Your team can see when you are available.')

  await expect.element(toggle).not.toBeChecked()

  await toggle.click()

  expect(onCheckedChange).toHaveBeenCalledOnce()
  expect(onCheckedChange.mock.calls[0]?.[0]).toBe(true)
  await expect.element(toggle).not.toBeChecked()

  await view.rerender(control(true))

  await expect.element(toggle).toBeChecked()
  expect(onCheckedChange).toHaveBeenCalledOnce()
})

it('skips a disabled switch in the tab order and keeps it inert', async () => {
  const onCheckedChange = vi.fn()

  const view = await render(
    <>
      <button type="button">Previous setting</button>
      <label htmlFor="managed">Managed notifications</label>
      <Switch id="managed" defaultChecked disabled onCheckedChange={onCheckedChange} />
      <button type="button">Next setting</button>
    </>,
  )

  const control = view.getByRole('switch', { name: 'Managed notifications' })
  const input = control.element() as HTMLInputElement

  await expect.element(control).toBeDisabled()
  view.getByRole('button', { name: 'Previous setting' }).element().focus()
  await userEvent.tab()

  await expect.element(view.getByRole('button', { name: 'Next setting' })).toHaveFocus()

  await view.getByText('Managed notifications').click({ force: true })
  input.click()

  await expect.element(control).toBeChecked()
  expect(onCheckedChange).not.toHaveBeenCalled()
})

it('uses native form validation, values and reset for an uncontrolled switch', async () => {
  const submit = vi.fn()

  const view = await render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        submit(Object.fromEntries(new FormData(event.currentTarget)))
      }}
    >
      <label>
        <Switch name="digest" value="enabled" required />
        Weekly digest
      </label>
      <Switch aria-label="Team updates" name="updates" defaultChecked />
      <Switch aria-label="Managed alerts" name="alerts" defaultChecked disabled />
      <button type="submit">Save</button>
      <button type="reset">Reset</button>
    </form>,
  )

  const digest = view.getByRole('switch', { name: 'Weekly digest' })
  const updates = view.getByRole('switch', { name: 'Team updates' })
  const save = view.getByRole('button', { name: 'Save' })
  const form = view.container.querySelector('form')!

  await save.click()

  expect(submit).not.toHaveBeenCalled()
  await expect.element(digest).toHaveFocus()
  expect(Object.fromEntries(new FormData(form))).toEqual({ updates: 'on' })

  await digest.click()
  await updates.click()
  await save.click()

  expect(submit).toHaveBeenCalledExactlyOnceWith({ digest: 'enabled' })

  await view.getByRole('button', { name: 'Reset' }).click()

  await expect.element(digest).not.toBeChecked()
  await expect.element(updates).toBeChecked()
  expect(Object.fromEntries(new FormData(form))).toEqual({ updates: 'on' })
})
