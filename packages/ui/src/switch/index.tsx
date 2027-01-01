'use client'

import type { ChangeEvent, ComponentPropsWithRef } from 'react'
import './switch.css'

export type SwitchProps = Omit<
  ComponentPropsWithRef<'input'>,
  | 'aria-checked'
  | 'children'
  | 'dangerouslySetInnerHTML'
  | 'defaultValue'
  | 'onChange'
  | 'readOnly'
  | 'role'
  | 'type'
> & {
  onCheckedChange?: ((checked: boolean, event: ChangeEvent<HTMLInputElement>) => void) | undefined
}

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
