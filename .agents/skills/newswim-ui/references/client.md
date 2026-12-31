## Interactive primitive

Use Button for a single control and Dialog for a compound control. Check the installed primitive's props, keyboard conventions and focus behavior. Keep the client directive at the interactive entry. Preserve refs, handlers and render composition. Test disabled and controlled behavior where applicable.

## Composition and overlays

- Exercise the actual consumer pairing in a browser. For example, render Dialog.Trigger with Button, then verify one control, the forwarded ref and one activation. The consumer fixture only checks types. Keep companion components in the example or test so callers choose what to import.
- Open the overlay in the built lab. The initial example scan may see only a trigger. Inspect the popup directly, including accessible name, focus entry and traversal, Escape, restoration, scrolling and scoped theme inheritance. Try a local token override to distinguish inheritance from a matching default.
- Try an ordinary child the host page might style, such as a heading or text field. Compare the open lab with the isolated component if they differ. See [preview style isolation](lessons/preview-styles.md).
- Report what you exercised with a keyboard, zoom and assistive technologies. Distinguish viewport changes and CSS scaling from browser zoom.
