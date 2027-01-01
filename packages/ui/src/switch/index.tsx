'use client'

import type { ChangeEvent, ComponentPropsWithRef } from 'react'
import './switch.css'

type CheckedChange = (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void

type SwitchState =
  | { checked?: never; defaultChecked?: boolean; onCheckedChange?: CheckedChange }
  | { checked: boolean; defaultChecked?: never; onCheckedChange: CheckedChange }
  | { checked: boolean; defaultChecked?: never; disabled: true; onCheckedChange?: never }

export type SwitchProps = Omit<
  ComponentPropsWithRef<'input'>,
  | 'aria-checked'
  | 'checked'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'defaultChecked'
  | 'defaultValue'
  | 'onChange'
  | 'readOnly'
  | 'role'
  | 'type'
> &
  SwitchState

export function Switch({ onCheckedChange, ...props }: SwitchProps) {
  return (
    <input
      {...props}
      type="checkbox"
      // oxlint-disable-next-line jsx-a11y/role-has-required-aria-props -- The native checkbox supplies the checked state.
      role="switch"
      data-ns="switch"
      onChange={onCheckedChange && ((event) => onCheckedChange(event.currentTarget.checked, event))}
    />
  )
}
