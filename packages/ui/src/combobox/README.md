# Combobox

Use a combobox when people need to find and choose a known option by typing part of its name. Use a native `select` for a short set of options that is easy to scan. Use a search input for queries that can contain arbitrary text.

```tsx
import { useId } from 'react'
import { Combobox } from '@newswim/ui/combobox'
import { Label } from '@newswim/ui/label'

const formats = ['AAC', 'FLAC', 'MP3', 'Opus', 'WAV']

export function ExportFormat() {
  const id = useId()

  return (
    <>
      <Label htmlFor={id}>Export format</Label>
      <Combobox.Root items={formats} name="format">
        <Combobox.Input id={id} />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Empty>No formats found.</Combobox.Empty>
              <Combobox.List>
                {(format: string) => (
                  <Combobox.Item key={format} value={format}>
                    {format}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </>
  )
}
```

## API

`Root` accepts `items` and `name`. Use `defaultValue` for an initial selection or `value` and `onValueChange` to control it. For options shaped as `{ value, label }`, the input displays the label and the form submits the value.

`Input` filters the list. An optional `Trigger` beside it in an `InputGroup` opens the list without typing. The caller supplies the options, validation and empty-state text.

`Positioner` anchors the scrollable `Popup`. Render each `Item` inside `List`. Keep `Empty` beside `List` so its live region can announce when no options match.

## Accessibility

Give the input a native label or `aria-label` and name any icon-only trigger. Arrow keys highlight an option and Enter selects it. A disabled option can be highlighted but cannot be selected.

With a selection and the list open, Escape closes the list and keeps the selection. Pressing Escape again in the focused input clears the selection. Inside a Dialog, Escape dismisses the dialog once the list is closed and the selection is empty.

## Theming

The popup matches its anchor's width. Set theme attributes on the document element or pass a `Portal.container` inside the required theme and direction scope.
