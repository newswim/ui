'use client'

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox'
import type { ComponentPropsWithRef } from 'react'
import './checkbox.css'

export type CheckboxProps = Omit<
  ComponentPropsWithRef<typeof BaseCheckbox.Root>,
  'children' | 'parent'
>

export function Checkbox(props: CheckboxProps) {
  return <BaseCheckbox.Root {...props} data-ns="checkbox" />
}
