'use client'

import { Button as BaseButton } from '@base-ui/react/button'
import type { ComponentPropsWithRef } from 'react'
import './button.css'

export type ButtonProps = ComponentPropsWithRef<typeof BaseButton> & {
  variant?: 'solid' | 'outline'
}

export function Button({ variant = 'solid', ...props }: ButtonProps) {
  return <BaseButton {...props} data-ns="button" data-variant={variant} />
}
