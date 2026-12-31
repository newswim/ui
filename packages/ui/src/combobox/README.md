# Combobox

Use a combobox when people need to find and choose a known option by typing part of its name. Use a native `select` for a short set of options that is easy to scan. Use a search input for queries that can contain arbitrary text.

```tsx
import { useId } from 'react'
import { Combobox } from '@newswim/ui/combobox'

const formats = ['AAC', 'FLAC', 'MP3', 'Opus', 'WAV']

export function ExportFormat() {
  const id = useId()

  return (
    <>
      <label htmlFor={id}>Export format</label>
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

Give `Input` a native label or `aria-label`. Typing filters the options. Use the arrows to highlight an option and Enter to select it. A disabled option can be highlighted but cannot be selected. An optional `Trigger` beside `Input` in an `InputGroup` opens the list without typing. Give an icon-only trigger an accessible name.

With a selection and the list open, Escape closes the list and keeps the selection. Pressing Escape again in the focused input clears the selection. Inside a Dialog, Escape dismisses the dialog once the list is closed and the selection is empty.

Base UI manages the popup, filtering, focus, selection and form participation. Use `defaultValue` for an initial selection or `value` and `onValueChange` to control selection. An option's value is submitted under `Root.name`. For options shaped as `{ value, label }`, the input displays the label and the form receives the value. Keep `Empty` beside `List` so its live region can announce when the filter finds no matches. The caller supplies options, validation, and empty-state text.

Use the parts' `render` props to compose the underlying elements and React 19 refs to reach them. Load `@newswim/foundations/tokens.css` once. The popup matches its anchor's width and scrolls within the available height. Set global theme attributes on the document element, or pass a `Portal.container` inside the required theme and direction scope.
