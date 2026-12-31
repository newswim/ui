# Button

Use for an action. Use a link for navigation. Supply a short verb phrase or an accessible name for an icon-only control. Use the outline variant for a secondary action.

```tsx
import { Button } from '@newswim/ui/button'

;<Button type="submit">Save changes</Button>
```

The React 19 ref, event handlers, disabled state and render composition follow Base UI Button. Prefer the native element. Check keyboard focus and activation again when changing the rendered element. Use explicit submit types in forms.
