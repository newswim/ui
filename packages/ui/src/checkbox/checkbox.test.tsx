import '@newswim/foundations/tokens.css'
import { createRef } from 'react'
import { expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { FormReset, Mixed } from './examples'
import { Checkbox } from './index'

it('uses one focusable control and toggles once per Space, pointer or label activation', async () => {
  const onCheckedChange = vi.fn()
  const ref = createRef<HTMLElement>()

  const view = await render(
    <>
      <input aria-label="Recording title" />
      <label>
        <Checkbox ref={ref} onCheckedChange={onCheckedChange} />
        Include captions
      </label>
      <button>Continue</button>
    </>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'Include captions' })

  expect(view.getByRole('checkbox').elements()).toHaveLength(1)
  await expect.element(checkbox).not.toBeChecked()

  await view.getByRole('textbox', { name: 'Recording title' }).click()
  await userEvent.tab()

  await expect.element(checkbox).toHaveFocus()
  expect(ref.current).toBe(checkbox.element())
  expect(getComputedStyle(ref.current!).outlineStyle).toBe('solid')

  await userEvent.keyboard(' ')
  await expect.element(checkbox).toBeChecked()

  await userEvent.keyboard('{Enter}')
  await expect.element(checkbox).toBeChecked()

  await checkbox.click()
  await expect.element(checkbox).not.toBeChecked()

  await view.getByText('Include captions', { exact: true }).click()
  await expect.element(checkbox).toBeChecked()
  expect(onCheckedChange.mock.calls.map(([checked]) => checked)).toEqual([true, false, true])

  await userEvent.tab()
  await expect.element(view.getByRole('button', { name: 'Continue' })).toHaveFocus()
})

it('reflects controlled state and applies mixed state to its group selection', async () => {
  const view = await render(<Mixed />)
  const all = view.getByRole('checkbox', { name: 'Select all recordings' })
  const interview = view.getByRole('checkbox', { name: 'Interview' })
  const fieldNotes = view.getByRole('checkbox', { name: 'Field notes' })

  await expect.element(all).toHaveAttribute('aria-checked', 'mixed')
  await expect.element(interview).toBeChecked()
  await expect.element(fieldNotes).not.toBeChecked()

  await all.click()
  await expect.element(all).toBeChecked()
  await expect.element(interview).toBeChecked()
  await expect.element(fieldNotes).toBeChecked()

  await fieldNotes.click()
  await expect.element(all).toHaveAttribute('aria-checked', 'mixed')

  await interview.click()
  await expect.element(all).toHaveAttribute('aria-checked', 'false')
})

it.each([true, false])(
  'keeps a disabled checkbox inert with fieldset disabled=%s',
  async (disabled) => {
    const onCheckedChange = vi.fn()

    const view = await render(
      <form>
        <input aria-label="Recording title" />
        <fieldset disabled={disabled}>
          <label>
            <Checkbox defaultChecked disabled name="original" onCheckedChange={onCheckedChange} />
            <span>Keep the original recording</span>
          </label>
        </fieldset>
        <button>Continue</button>
      </form>,
    )

    const checkbox = view.getByRole('checkbox', { name: 'Keep the original recording' })

    await view.getByRole('textbox', { name: 'Recording title' }).click()
    await userEvent.tab()

    await expect.element(view.getByRole('button', { name: 'Continue' })).toHaveFocus()
    await expect.element(checkbox).toBeDisabled()
    await expect.element(checkbox).toHaveAttribute('aria-disabled', 'true')

    await view.getByText('Keep the original recording', { exact: true }).click({ force: true })

    await expect.element(checkbox).toBeChecked()
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(new FormData(view.container.querySelector('form')!).has('original')).toBe(false)
  },
)

it('keeps a read-only checkbox focusable and leaves its value unchanged', async () => {
  const onCheckedChange = vi.fn()

  const view = await render(
    <label>
      <Checkbox readOnly onCheckedChange={onCheckedChange} />
      Include notes
    </label>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'Include notes' })

  await userEvent.tab()
  await expect.element(checkbox).toHaveFocus()
  await expect.element(checkbox).toHaveAttribute('aria-readonly', 'true')

  await userEvent.keyboard(' ')
  await checkbox.click()

  await expect.element(checkbox).not.toBeChecked()
  expect(onCheckedChange).not.toHaveBeenCalled()
})

it('associates an explicit label and submits the checked value through native form validation', async () => {
  const onSubmit = vi.fn()
  const inputRef = createRef<HTMLInputElement>()

  const view = await render(
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit([...new FormData(event.currentTarget)])
      }}
    >
      <Checkbox id="reviewed" inputRef={inputRef} name="review" value="complete" required />
      <label htmlFor="reviewed">I reviewed the captions</label>
      <button>Submit</button>
    </form>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'I reviewed the captions' })

  await expect.element(checkbox).toHaveAttribute('aria-required', 'true')
  expect(inputRef.current?.id).toBe('reviewed')
  expect(inputRef.current?.validity.valueMissing).toBe(true)

  await view.getByRole('button', { name: 'Submit' }).click()

  expect(onSubmit).not.toHaveBeenCalled()
  await expect.element(checkbox).toHaveFocus()

  await view.getByText('I reviewed the captions', { exact: true }).click()
  await expect.element(checkbox).toBeChecked()

  await userEvent.keyboard('{Enter}')

  expect(onSubmit).toHaveBeenCalledExactlyOnceWith([['review', 'complete']])
  await expect.element(checkbox).toBeChecked()
})

it('resets the visible selection and the submitted value together', async () => {
  const view = await render(<FormReset />)
  const form = view.container.querySelector('form')!
  const checkbox = view.getByRole('checkbox', { name: 'Include liner notes' })

  await checkbox.click()
  await expect.element(checkbox).not.toBeChecked()
  expect(new FormData(form).has('notes')).toBe(false)

  await view.getByRole('button', { name: 'Reset' }).click()

  expect(new FormData(form).get('notes')).toBe('include')
  await expect.element(checkbox).toBeChecked()

  await checkbox.click()
  await expect.element(checkbox).not.toBeChecked()
  expect(new FormData(form).has('notes')).toBe(false)
})

it('keeps help text separate from the name of a wrapped checkbox', async () => {
  const view = await render(
    <>
      <label>
        <Checkbox aria-describedby="caption-help" />
        Include captions
      </label>
      <p id="caption-help">Adds a separate subtitle file.</p>
    </>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'Include captions', exact: true })

  await expect.element(checkbox).toHaveAccessibleDescription('Adds a separate subtitle file.')
})

it('activates a composed button once through its separate label', async () => {
  const onCheckedChange = vi.fn()

  const view = await render(
    <>
      <Checkbox
        id="audio"
        nativeButton
        // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- The test verifies the native label after Base UI assigns the button id.
        render={<button type="button" />}
        onCheckedChange={onCheckedChange}
      />
      <label htmlFor="audio">Include audio</label>
    </>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'Include audio', exact: true })

  expect(view.container.querySelector('label')?.control).toBe(checkbox.element())

  await view.getByText('Include audio', { exact: true }).click()

  await expect.element(checkbox).toBeChecked()
  expect(onCheckedChange).toHaveBeenCalledOnce()
})

it('preserves a composed control, accessible description and both click handlers', async () => {
  const onClick = vi.fn()
  const renderClick = vi.fn()
  const ref = createRef<HTMLElement>()

  const view = await render(
    <>
      <Checkbox
        aria-describedby="download-help"
        nativeButton
        onClick={onClick}
        ref={ref}
        render={<button aria-label="Include audio" type="button" onClick={renderClick} />}
      />
      <p id="download-help">The download will be larger.</p>
    </>,
  )

  const checkbox = view.getByRole('checkbox', { name: 'Include audio' })

  expect(view.container.querySelectorAll('button')).toHaveLength(1)
  expect(ref.current).toBe(checkbox.element())
  await expect.element(checkbox).toHaveAccessibleDescription('The download will be larger.')

  await checkbox.click()

  await expect.element(checkbox).toBeChecked()
  expect(onClick).toHaveBeenCalledOnce()
  expect(renderClick).toHaveBeenCalledOnce()
})
