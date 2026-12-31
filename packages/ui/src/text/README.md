# Text

Use Text for inline body copy. Choose the muted tone for secondary information.

```tsx
import { Text } from '@newswim/ui/text'

export function EditTime() {
  return <Text tone="muted">Last edited yesterday</Text>
}
```

## API

`tone` accepts `default` or `muted`. The underlying `span` accepts native attributes and a React 19 `ref`. The parent controls language, direction and layout.

## Accessibility

Keep headings, paragraphs, labels and links semantic in the surrounding markup. Text adds no keyboard interaction. Check text contrast and wrapping at the narrowest supported width.
