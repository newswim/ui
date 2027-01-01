# Checkbox

Use a checkbox for an independent choice, such as including captions in an export. Use a radio group for mutually exclusive choices.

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

Pass `disabled` directly to each checkbox to remove it from keyboard navigation and form submission. A disabled `fieldset` alone disables the hidden input but leaves the visible control interactive. Use a native checkbox when the fieldset must manage this automatically.

Use `readOnly` to keep it focusable and prevent changes. Pass `name` and optionally `value` to submit its checked value with a form. An unchecked box is omitted by default. Use `required` when the form requires a check.

The default element is a focusable `span` with checkbox semantics. Base UI provides an accompanying form input. Pass `ref` for the focusable element and `inputRef` for the form input. Pass event handlers directly. If composing a native button through `render`, set `nativeButton` and give the button an accessible name.

## Resetting a form

In a form with a reset button, control the checkbox and restore its initial state in the form’s `onReset` handler. The Form Reset example uses `onReset={() => setIncludeNotes(true)}`. A native reset alone can change the hidden input’s submitted value while leaving the visible checkmark unchanged. Use a native `<input type="checkbox">` if the form relies on automatic reset.

## Accessibility

Give each checkbox a visible label. Wrap the default Checkbox in a `<label>` or match its `id` to the label’s `htmlFor`. Group related choices in a `fieldset` with a `legend`.

Keep help text outside the label and reference its `id` with `aria-describedby` on Checkbox. Inside the label, the same text can become part of both the accessible name and the description.

When using `nativeButton` with `render={<button type="button" />}`, use a separate label with `htmlFor`. The button receives the Checkbox `id`. A wrapping label would contain two labelable controls, the button and the hidden form input.

Tab moves focus to an enabled checkbox. Space toggles it. Enter can submit the enclosing form when it has a default submit button. Checkbox exposes `aria-checked="mixed"` for a mixed selection.
