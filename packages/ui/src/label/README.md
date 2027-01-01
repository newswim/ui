# Label

Use Label to name a form control with visible text styled by the shared label typography. A plain `label` provides the same native association with styles supplied by the app.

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

Label renders a native `label` with `--ns-label` typography, `--ns-ink` color and wrapping for long text. It accepts native label props and a React 19 `ref` to the `HTMLLabelElement`. The caller controls layout and spacing.

## Accessibility

Match `htmlFor` to a labelable control’s unique `id`, or wrap a single labelable control. Tab moves focus to the enabled control. Clicking the label uses native control behavior, such as focusing a text field or toggling a checkbox. Put instructions and errors outside the label and associate them with `aria-describedby` on the control. Use `legend` to name a group inside a `fieldset`.
