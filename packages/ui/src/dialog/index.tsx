'use client'

import { Dialog as BaseDialog, type DialogTriggerProps } from '@base-ui/react/dialog'
import type { ComponentPropsWithRef, RefAttributes } from 'react'
import './dialog.css'

function Trigger<Payload>(props: DialogTriggerProps<Payload> & RefAttributes<HTMLElement>) {
  return <BaseDialog.Trigger {...props} data-ns="dialog" data-part="trigger" />
}

function Portal(props: ComponentPropsWithRef<typeof BaseDialog.Portal>) {
  return <BaseDialog.Portal {...props} data-ns="dialog" data-part="portal" />
}

function Backdrop(props: ComponentPropsWithRef<typeof BaseDialog.Backdrop>) {
  return <BaseDialog.Backdrop {...props} data-ns="dialog" data-part="backdrop" />
}

function Popup(props: ComponentPropsWithRef<typeof BaseDialog.Popup>) {
  return <BaseDialog.Popup {...props} data-ns="dialog" data-part="popup" />
}

function Title(props: ComponentPropsWithRef<typeof BaseDialog.Title>) {
  return <BaseDialog.Title {...props} data-ns="dialog" data-part="title" />
}

function Description(props: ComponentPropsWithRef<typeof BaseDialog.Description>) {
  return <BaseDialog.Description {...props} data-ns="dialog" data-part="description" />
}

function Close(props: ComponentPropsWithRef<typeof BaseDialog.Close>) {
  return <BaseDialog.Close {...props} data-ns="dialog" data-part="close" />
}

export const Dialog = {
  Root: BaseDialog.Root,
  Trigger,
  Portal,
  Backdrop,
  Popup,
  Title,
  Description,
  Close,
}
