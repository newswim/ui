# Switch

Use a switch to turn a setting on or off. Use a checkbox to select items from a list.

```tsx
import { useState } from 'react'
import { Switch } from '@newswim/ui/switch'

export function NotificationsSetting() {
  const [enabled, setEnabled] = useState(false)

  return (
    <label>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
      Email notifications
    </label>
  )
}
```

## API

The switch starts off. Use `defaultChecked` to set the initial uncontrolled value. For an interactive controlled switch, pass `checked` and `onCheckedChange` together. Choose either `checked` or `defaultChecked`. The callback accepts the new boolean and the React change event. Pass `disabled` to prevent interaction. The `ref` points to the underlying checkbox input.

## Accessibility

Use a visible `label` that wraps the switch or connects to its `id` with `htmlFor`. If the visible label needs more context, include its text in the accessible name. For example, the preview toolbar expands “Dark” to “Dark examples” with `aria-label`. Keep the name the same when the setting changes. Tab focuses an enabled switch and Space toggles it.

## Forms

Set `name` to include the checked switch in form data. The submitted value defaults to `on` and can be set with `value`. Use `required` if the setting must be on before submission. A native form reset restores an uncontrolled switch to its initial value. For a controlled switch, update the owning state when the form resets.
