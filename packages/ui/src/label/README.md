# Label

Use Label to give a form control a visible name in the theme’s label style. Use a native `<label>` when the app supplies its own styles.

```tsx
import { useId } from 'react'
import { Label } from '@newswim/ui/label'

export function RecordingTitle() {
  const id = useId()

  return (
    <div>
      <Label htmlFor={id}>Recording title</Label>
      <input id={id} name="title" />
    </div>
  )
}
```

## API

Label renders a native `label` with `--ns-label` typography, `--ns-ink` color and wrapping for long text. It accepts native label props and a React 19 `ref` to the `HTMLLabelElement`. The caller controls layout and spacing. Wrapped Switch uses `inline-flex` and `gap: var(--ns-space-sm)` to separate the switch from its text.

## Accessibility

Match `htmlFor` to the control’s unique `id`, or wrap one labelable control. Check what a component renders before wrapping it. For example, Checkbox with `nativeButton` renders both a button and a form input. Give the button a separate label using `htmlFor`.

Clicking a label focuses its text field or toggles its checkbox. Tab moves focus to the control. Set `disabled` on the control itself.

Keep instructions and errors outside the label. Reference them with `aria-describedby` on the control so they stay separate from its name. Use `legend` to name a group inside a `fieldset`.
