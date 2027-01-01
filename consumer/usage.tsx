// Resolve the built packages like an application. Never reach into src from this fixture.
import '@newswim/foundations/tokens.css'
import { Button } from '@newswim/ui/button'
import { Checkbox, type CheckboxProps } from '@newswim/ui/checkbox'
import { Combobox } from '@newswim/ui/combobox'
import { Dialog } from '@newswim/ui/dialog'
import { Label } from '@newswim/ui/label'
import { Switch } from '@newswim/ui/switch'
import { Text } from '@newswim/ui/text'
import { Tooltip } from '@newswim/ui/tooltip'
import { useState } from 'react'

export const action = <Button variant="outline">Retry</Button>
export const hint = <Text tone="muted">Connection lost</Text>

export function CaptionOption({
  checked,
  onCheckedChange,
}: Pick<CheckboxProps, 'checked' | 'onCheckedChange'>) {
  return (
    <label>
      <Checkbox
        checked={checked}
        onCheckedChange={onCheckedChange}
        name="captions"
        value="include"
      />
      Include captions
    </label>
  )
}

// @ts-expect-error Base UI's parent prop requires a CheckboxGroup. Derive mixed state in the app.
export const unsupportedParent = <Checkbox parent name="all" />

export function NotificationsSetting() {
  const [enabled, setEnabled] = useState(false)

  return (
    <Label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--ns-space-sm)' }}>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
      Email notifications
    </Label>
  )
}

export const managed = <Switch aria-label="Managed updates" disabled checked />

// @ts-expect-error A controlled, interactive switch must send changes to its owner.
export const missingHandler = <Switch aria-label="Updates" checked />

// @ts-expect-error The initial uncontrolled value and controlled value are mutually exclusive.
export const conflictingValues = <Switch aria-label="Updates" defaultChecked checked disabled />

export const details = (
  <Dialog.Root>
    <Dialog.Trigger render={<Button variant="outline" />}>View details</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Backdrop />
      <Dialog.Popup>
        <Dialog.Title>Connection details</Dialog.Title>
        <Dialog.Description>The last attempt timed out.</Dialog.Description>
        <Dialog.Close>Done</Dialog.Close>
      </Dialog.Popup>
    </Dialog.Portal>
  </Dialog.Root>
)

const projects = [
  { value: 'new-interviews', label: 'New interviews' },
  { value: 'field-recordings', label: 'Field recordings' },
]

export const destination = (
  <Combobox.Root items={projects} name="project" defaultValue={projects[0]}>
    <Combobox.Input aria-label="Destination project" />
    <Combobox.Portal>
      <Combobox.Positioner>
        <Combobox.Popup>
          <Combobox.Empty>No projects found.</Combobox.Empty>
          <Combobox.List>
            {(project: (typeof projects)[number]) => (
              <Combobox.Item key={project.value} value={project}>
                {project.label}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Popup>
      </Combobox.Positioner>
    </Combobox.Portal>
  </Combobox.Root>
)

export const removeFromQueue = (
  <Tooltip.Root>
    <Tooltip.Trigger render={<Button variant="outline" />}>Remove from queue</Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Positioner side="top">
        <Tooltip.Popup>The original file stays in the archive.</Tooltip.Popup>
      </Tooltip.Positioner>
    </Tooltip.Portal>
  </Tooltip.Root>
)

// @ts-expect-error Keep unsupported application-specific states out of the primitive.
export const invalid = <Button variant="checkout">Buy</Button>
