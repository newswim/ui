import type { ComponentPropsWithRef } from 'react'
import './label.css'

export type LabelProps = ComponentPropsWithRef<'label'>

export function Label({ htmlFor, children, ...props }: LabelProps) {
  return (
    <label {...props} data-ns="label" htmlFor={htmlFor}>
      {children}
    </label>
  )
}
