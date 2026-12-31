# Checkbox

Use Checkbox for an independent option, such as including captions in an export. Use a native `<input type="checkbox">` when platform styling fits the form. Use a radio group for mutually exclusive choices.

```tsx
import { Checkbox } from '@newswim/ui/checkbox'

export function CaptionOption() {
  return (
    <label>
      <Checkbox name="captions" defaultChecked /> Include captions
    </label>
  )
}
```

## API

Checkbox starts unchecked. Use `defaultChecked` to set its initial value or pair `checked` with `onCheckedChange` to control it. Set `indeterminate` to show a mixed state, for example when only some items are selected. Derive that state from the selection. The underlying boolean still determines the submitted value.

Use `disabled` to remove the checkbox from keyboard navigation and form submission. Use `readOnly` to keep it focusable and prevent changes. Pass `name` and optionally `value` to submit its checked value with a form. An unchecked box is omitted by default. Use `required` when the form requires a check.

The default element is a focusable `span` with checkbox semantics. Base UI provides an accompanying form input. Pass `ref` for the focusable element and `inputRef` for the form input. Pass event handlers directly. If composing a native button through `render`, set `nativeButton` and give the button an accessible name.

## Accessibility

Give each checkbox a visible label. Wrap it in a `<label>` or match its `id` to a label's `htmlFor`. Use `aria-describedby` for separate instructions. For related choices, group the options and name the group.

Tab moves focus to an enabled checkbox. Space toggles it. Enter can submit the enclosing form when it has a default submit button. Checkbox exposes `aria-checked="mixed"` for a mixed selection.
