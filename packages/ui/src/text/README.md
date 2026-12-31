# Text

Use for an inline run of body copy. Keep headings, paragraphs, labels and links semantic in the surrounding markup. Muted text is for secondary information.

```tsx
import { Text } from '@newswim/ui/text'

;<Text tone="muted">Last edited yesterday</Text>
```

The underlying span accepts native attributes and a ref. The parent owns language, direction and layout. Verify long values wrap at the narrowest supported width.
