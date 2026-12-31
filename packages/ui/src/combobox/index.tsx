'use client'

import { Combobox as BaseCombobox } from '@base-ui/react/combobox'
import type { ComponentPropsWithRef } from 'react'
import './combobox.css'

function InputGroup(props: ComponentPropsWithRef<typeof BaseCombobox.InputGroup>) {
  return <BaseCombobox.InputGroup {...props} data-ns="combobox" data-part="input-group" />
}

function Input(props: ComponentPropsWithRef<typeof BaseCombobox.Input>) {
  return <BaseCombobox.Input {...props} data-ns="combobox" data-part="input" />
}

function Trigger(props: ComponentPropsWithRef<typeof BaseCombobox.Trigger>) {
  return <BaseCombobox.Trigger {...props} data-ns="combobox" data-part="trigger" />
}

function Portal(props: ComponentPropsWithRef<typeof BaseCombobox.Portal>) {
  return <BaseCombobox.Portal {...props} data-ns="combobox" data-part="portal" />
}

function Positioner(props: ComponentPropsWithRef<typeof BaseCombobox.Positioner>) {
  return (
    <BaseCombobox.Positioner
      align="start"
      sideOffset={6}
      {...props}
      data-ns="combobox"
      data-part="positioner"
    />
  )
}

function Popup(props: ComponentPropsWithRef<typeof BaseCombobox.Popup>) {
  return <BaseCombobox.Popup {...props} data-ns="combobox" data-part="popup" />
}

function Empty(props: ComponentPropsWithRef<typeof BaseCombobox.Empty>) {
  return <BaseCombobox.Empty {...props} data-ns="combobox" data-part="empty" />
}

function List(props: ComponentPropsWithRef<typeof BaseCombobox.List>) {
  return <BaseCombobox.List {...props} data-ns="combobox" data-part="list" />
}

function Item(props: ComponentPropsWithRef<typeof BaseCombobox.Item>) {
  return <BaseCombobox.Item {...props} data-ns="combobox" data-part="item" />
}

export const Combobox = {
  Root: BaseCombobox.Root,
  InputGroup,
  Input,
  Trigger,
  Portal,
  Positioner,
  Popup,
  Empty,
  List,
  Item,
}
