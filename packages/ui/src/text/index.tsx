import type { ComponentPropsWithRef } from 'react'
import './text.css'

export type TextProps = ComponentPropsWithRef<'span'> & { tone?: 'default' | 'muted' }

export function Text({ tone = 'default', ...props }: TextProps) {
  return <span {...props} data-ns="text" data-tone={tone} />
}
