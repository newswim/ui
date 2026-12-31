# Button

Use a button to perform an action. Use a link to navigate to a different location.

```tsx
import { Button } from '@newswim/ui/button'

export function SaveButton() {
  return <Button type="submit">Save changes</Button>
}
```

## API

`variant` accepts `solid` (default) or `outline`. Use the outline variant for a secondary action.

Pass `onClick`, `disabled` and a React 19 `ref` directly. Set `type="submit"` explicitly for a form submission. Use `render` to compose one underlying control.

## Accessibility

Give the action a short verb phrase. Supply an accessible name for an icon-only button. Tab moves focus to an enabled button. Enter and Space activate it. Check focus and activation again after changing the rendered element.
