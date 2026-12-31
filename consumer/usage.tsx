// Resolve the built packages like an application. Never reach into src from this fixture.
import '@newswim/foundations/tokens.css'
import { Button } from '@newswim/ui/button'
import { Dialog } from '@newswim/ui/dialog'
import { Text } from '@newswim/ui/text'

export const action = <Button variant="outline">Retry</Button>
export const hint = <Text tone="muted">Connection lost</Text>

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

// @ts-expect-error Keep unsupported application-specific states out of the primitive.
export const invalid = <Button variant="checkout">Buy</Button>
