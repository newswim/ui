## Interactive primitive

See Button for a single control, Dialog for a modal and Combobox for a searchable list. Check the installed primitive's props, keyboard conventions and focus behavior. Keep the client directive at the interactive entry. Preserve refs, handlers and render composition. Test disabled and controlled behavior where applicable.

## Form controls

When a primitive uses a separate input for submission, compare the visible state, accessible state and `FormData` after changes, validation and reset. Try the next activation too. For example, with Base UI 1.10 Checkbox, a native reset can restore the hidden input while leaving the visible checkmark unchanged. The [Form Reset example](../../../../packages/ui/src/checkbox/examples.tsx) restores the controlled value in the form’s `onReset` handler.

Check each labeling pattern against the rendered HTML. A wrapping label can contain only one labelable control. For example, [Checkbox](../../../../packages/ui/src/checkbox/README.md) rendered as a button needs a separate label because the form input is also labelable. Click the label text and check for one activation. Keep help text outside the label and verify the accessible name and description separately.

## Composition and overlays

- Exercise the actual consumer pairing in a browser. For example, render Dialog.Trigger with Button, then verify one control, the forwarded ref and one activation. The consumer fixture only checks types. Keep companion components in the example or test so callers choose what to import.
- Check the accessible name and description before focus, while open and after dismissal. Base UI can give props on a composed element precedence over generated attributes. Try an existing help ID, an explicitly undefined `aria-describedby` and a custom popup element. Verify that each referenced ID resolves to the intended content.
- Open the overlay in the built lab. The initial example scan may see only a trigger. Inspect the popup directly, including accessible name, focus entry and traversal, Escape, restoration, scrolling and scoped theme inheritance. Try a local token override to distinguish inheritance from a matching default.
- For nested overlays, follow each Escape press from the inner control to its parent. Check focus and any changes to the selected or submitted value after each press. For a picker, distinguish typed text, the highlighted option and the committed selection.
- Check the whole page with the popup open as well as the component in isolation. Place focusable controls on both sides and try Tab and Shift+Tab. See [Combobox and surrounding controls](lessons/combobox-focus.md).
- Try an ordinary child the host page might style, such as a heading or text field. Compare the open lab with the isolated component if they differ. See [preview style isolation](lessons/preview-styles.md).
- Report what you exercised with a keyboard, zoom and assistive technologies. Distinguish viewport changes and CSS scaling from browser zoom.
