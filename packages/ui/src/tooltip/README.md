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

## API

`Trigger` renders a button by default. Use `render` to compose a different control. `Trigger.disabled` and `Root.disabled` suppress the popup. Disable the composed control itself to prevent activation.

Use `Root.open` and `onOpenChange` for controlled state. `Positioner` starts above the control with a 6 px gap and can change sides to fit. Adjust `side`, `align` and `sideOffset` to change placement.

## Accessibility

Give the trigger its own accessible name. Hover or focus opens the hint. Move the pointer away, tab away or press Escape to dismiss it. Touch users rely on the visible control and inline help.

The hidden popup stays mounted so the trigger has a description before focus. Tooltip owns the popup ID and role. Forward the supplied props in a render function to keep the description connected.

## Theming

The popup uses `--ns-label`. Keep hints short enough to fit with enlarged text. Pass `Portal.container` inside a scoped theme to inherit the scheme and direction.
