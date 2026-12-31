# Tooltip

Use a tooltip for a short, optional description of a named control. Keep information needed to use the control in visible text. Use a disclosure or dialog when the content needs links, buttons or more room.

```tsx
import { Button } from '@newswim/ui/button'
import { Tooltip } from '@newswim/ui/tooltip'

export function RemoveFromQueue({ onRemove }: { onRemove: () => void }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Button variant="outline" onClick={onRemove} />}>
        Remove from queue
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner>
          <Tooltip.Popup>The original file stays in the archive.</Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}
```

`Trigger` renders an ordinary button by default. Use its `render` prop for a different control or a styled button. Put the accessible name on the control. Tooltip keeps the popup mounted while hidden so its text provides an accessible description on focus. `Trigger.disabled` and `Root.disabled` disable tooltip behavior while preserving the control's own availability. Apply a native `disabled` attribute to the composed control when the action itself is unavailable.

Tooltip owns the popup ID and role. When composing with a render function, forward the supplied props to the element so the description stays connected. Keep hints short enough to fit above or below their control with enlarged text.

Base UI manages hover, keyboard focus, Escape and positioning. The popup stays open while the pointer is over its contents by default. Touch relies on the visible control and any inline help. Use `Root.open` and `onOpenChange` for controlled state. `Positioner` starts above the control with a 6 px gap and can change sides to fit. Its placement props let the caller adjust the preferred side, alignment and offset.

Load `@newswim/foundations/tokens.css` once. Pass `Portal.container` inside a scoped theme so the popup inherits the scheme and direction. A portal without a container inherits from the document.
