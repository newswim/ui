# Dialog

Use a dialog for a short task that temporarily takes focus from the page. Use inline disclosure for supporting details that can stay alongside the page. Keep the content and next steps in the product.

```tsx
import { Dialog } from '@newswim/ui/dialog'

export function ExportDetails() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>View export details</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Export details</Dialog.Title>
          <Dialog.Description>Your selection will be exported as a WAV file.</Dialog.Description>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
```

## API

`Root` is modal by default. Use `open` and `onOpenChange` to control visibility. Set `disablePointerDismissal` to keep the popup open on outside presses.

`Trigger` opens the dialog and `Close` dismisses it. Place the `Backdrop` and scrollable `Popup` inside `Portal`. Use `render` to compose parts and React 19 refs to reach their elements.

## Accessibility

Name the popup with `Title` and add a short `Description` when it helps. Include a labeled `Close` control. Tab and Shift+Tab cycle through the modal. Escape dismisses it and returns focus to the trigger.

For long content, pass a ref to the title with `tabIndex={-1}` as `Popup.initialFocus` so readers start at the top.

## Theming

Set theme attributes on the document element or pass a `Portal.container` in the desired scope. The popup inherits its theme and direction from the portal's DOM ancestors.
