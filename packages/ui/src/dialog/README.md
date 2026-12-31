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

Use `Title` to name the popup and `Description` for a brief summary when it adds context. Put a labeled `Close` control inside the popup. The popup scrolls when content exceeds the available height. For long content, pass a ref to the title with `tabIndex={-1}` as `Popup.initialFocus` so readers start at the top.

Base UI manages the dialog state, Escape, focus and outside presses. `Root` is modal by default and also accepts controlled `open` and `onOpenChange`. Set `disablePointerDismissal` when a click or tap outside should keep the popup open. Use `render` to compose individual parts and React 19 refs to reach their elements.

Load `@newswim/foundations/tokens.css` once. A portal inherits its scheme, density and direction from its DOM ancestors. Put global theme attributes on the document element or pass `Portal.container` inside the scope the popup should inherit. The backdrop provides visual separation for a modal dialog.
