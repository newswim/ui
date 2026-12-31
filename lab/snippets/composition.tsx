import { Button } from '@newswim/ui/button'
import { Dialog } from '@newswim/ui/dialog'

export function Settings() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" />}>Export settings</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Export settings</Dialog.Title>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
