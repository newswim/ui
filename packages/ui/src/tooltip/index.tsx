'use client'

import {
  Tooltip as BaseTooltip,
  type TooltipRootProps,
  type TooltipTriggerProps,
} from '@base-ui/react/tooltip'
import {
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useId,
  type AriaAttributes,
  type ComponentPropsWithRef,
  type RefAttributes,
} from 'react'
import './tooltip.css'

const PopupId = createContext<string | undefined>(undefined)

function Root<Payload>(props: TooltipRootProps<Payload>) {
  const id = useId()

  return (
    <PopupId value={id}>
      <BaseTooltip.Root {...props} />
    </PopupId>
  )
}

function Trigger<Payload>({
  'aria-describedby': describedBy,
  render,
  ...props
}: TooltipTriggerProps<Payload> & RefAttributes<HTMLElement>) {
  const popupId = useContext(PopupId)
  const element = isValidElement<AriaAttributes>(render) ? render : undefined
  const elementDescription = element?.props?.['aria-describedby']
  const description = [describedBy, elementDescription, popupId].filter(Boolean).join(' ')

  // Base UI gives the render element's props precedence over the trigger's props.
  const composed =
    element && elementDescription
      ? cloneElement(element, { 'aria-describedby': description })
      : render

  return (
    <BaseTooltip.Trigger
      {...props}
      render={composed}
      aria-describedby={description || undefined}
      data-ns="tooltip"
      data-part="trigger"
    />
  )
}

function Portal(props: Omit<ComponentPropsWithRef<typeof BaseTooltip.Portal>, 'keepMounted'>) {
  // The hidden popup remains available as a description before the trigger receives focus.
  return <BaseTooltip.Portal {...props} keepMounted data-ns="tooltip" data-part="portal" />
}

function Positioner({
  sideOffset = 6,
  ...props
}: ComponentPropsWithRef<typeof BaseTooltip.Positioner>) {
  return (
    <BaseTooltip.Positioner
      {...props}
      sideOffset={sideOffset}
      data-ns="tooltip"
      data-part="positioner"
    />
  )
}

function Popup(props: Omit<ComponentPropsWithRef<typeof BaseTooltip.Popup>, 'id' | 'role'>) {
  const id = useContext(PopupId)

  return <BaseTooltip.Popup {...props} id={id} role="tooltip" data-ns="tooltip" data-part="popup" />
}

export const Tooltip = {
  Root,
  Trigger,
  Portal,
  Positioner,
  Popup,
}
