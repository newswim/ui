import '@newswim/foundations/tokens.css'
import { createRef } from 'react'
import { it, expect, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-react'
import { Button } from './index'

it('forwards a ref and activates once per keyboard or pointer action', async () => {
  const onClick = vi.fn()
  const ref = createRef<HTMLElement>()

  const view = await render(
    <>
      <input aria-label="Title" />
      <Button ref={ref} onClick={onClick}>
        Save
      </Button>
    </>,
  )

  view.container.querySelector('input')!.focus()
  await userEvent.tab()

  const button = view.getByRole('button', { name: 'Save' })

  await expect.element(button).toHaveFocus()
  expect(ref.current).toBe(document.activeElement)
  expect(getComputedStyle(ref.current!).outlineStyle).toBe('solid')

  await userEvent.keyboard('{Enter}')

  expect(onClick).toHaveBeenCalledTimes(1)

  await userEvent.keyboard(' ')

  expect(onClick).toHaveBeenCalledTimes(2)

  await button.click()

  expect(onClick).toHaveBeenCalledTimes(3)
})

it('keeps a disabled button inert', async () => {
  const onClick = vi.fn()

  const view = await render(
    <Button disabled onClick={onClick}>
      Save
    </Button>,
  )

  const button = view.getByRole('button')

  await expect.element(button).toBeDisabled()

  ;(button.element() as HTMLButtonElement).click()

  expect(onClick).not.toHaveBeenCalled()
})

it('composes the render element into one native control', async () => {
  const action = vi.fn()

  const view = await render(
    <Button render={<button aria-label="Publish" type="submit" onClick={action} />}>
      Publish
    </Button>,
  )

  expect(view.container.querySelectorAll('button')).toHaveLength(1)

  const button = view.getByRole('button', { name: 'Publish' })

  await expect.element(button).toHaveAttribute('type', 'submit')

  await button.click()

  expect(action).toHaveBeenCalledOnce()
})
