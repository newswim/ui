import '@newswim/foundations/tokens.css'
import { createRef } from 'react'
import { expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { WrappedSwitch } from './examples'
import { Label } from './index'

it('names and focuses an explicitly associated input through a native label', async () => {
  const ref = createRef<HTMLLabelElement>()

  const view = await render(
    <>
      <button type="button">Previous control</button>
      <Label ref={ref} htmlFor="recording" className="field-name" lang="en">
        Recording title
      </Label>
      <input id="recording" name="title" />
    </>,
  )

  const field = view.getByRole('textbox', { name: 'Recording title' })
  const label = view.container.querySelector('label')!
  const previous = view.getByRole('button', { name: 'Previous control' })

  expect(ref.current).toBe(label)
  expect(label).toHaveAttribute('for', 'recording')
  expect(label).toHaveAttribute('class', 'field-name')
  expect(label).toHaveAttribute('lang', 'en')
  expect(label.control).toBe(field.element())

  await previous.click()
  await userEvent.tab()

  await expect.element(field).toHaveFocus()

  await previous.click()
  await view.getByText('Recording title').click()

  await expect.element(field).toHaveFocus()
})

it('activates a wrapped checkbox once and respects the control’s disabled state', async () => {
  const onChange = vi.fn()

  const view = await render(
    <>
      <Label>
        <input type="checkbox" onChange={onChange} /> Include captions
      </Label>
      <Label>
        <input type="checkbox" disabled onChange={onChange} /> Include speaker names
      </Label>
    </>,
  )

  const captions = view.getByRole('checkbox', { name: 'Include captions' })
  const speakers = view.getByRole('checkbox', { name: 'Include speaker names' })

  await view.getByText('Include captions').click()

  await expect.element(captions).toBeChecked()
  expect(onChange).toHaveBeenCalledOnce()

  await view.getByText('Include speaker names').click({ force: true })

  await expect.element(speakers).toBeDisabled()
  await expect.element(speakers).not.toBeChecked()
  expect(onChange).toHaveBeenCalledOnce()
})

it('toggles the wrapped Switch when its label text is clicked', async () => {
  const view = await render(<WrappedSwitch />)
  const control = view.getByRole('switch', { name: 'Email notifications', exact: true })

  await expect.element(control).not.toBeChecked()

  await view.getByText('Email notifications', { exact: true }).click()

  await expect.element(control).toBeChecked()
})

it('uses scoped label tokens and wraps long text in a narrow RTL field', async () => {
  const view = await render(
    <div dir="rtl" style={{ width: 240 }}>
      <Label htmlFor="archive">CommunityArchiveRecordingMastersAndPreservationCopies</Label>
      <input id="archive" />
    </div>,
  )

  const scope = view.container.querySelector('div[dir="rtl"]')!
  const label = scope.querySelector('label')!

  view.container.style.setProperty('--ns-label', '700 2rem/1.4 monospace')
  view.container.style.setProperty('--ns-ink', 'rgb(43, 53, 56)')

  const style = getComputedStyle(label)

  expect(style.color).toBe('rgb(43, 53, 56)')
  expect(style.fontFamily).toBe('monospace')
  expect(style.fontSize).toBe('32px')
  expect(style.fontWeight).toBe('700')
  expect(style.direction).toBe('rtl')
  expect(scope.scrollWidth).toBeLessThanOrEqual(scope.clientWidth)
})
