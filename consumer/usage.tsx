// Resolve the built packages like an application. Never reach into src from this fixture.
import '@newswim/foundations/tokens.css'
import { Button } from '@newswim/ui/button'
import { Text } from '@newswim/ui/text'

export const action = <Button variant="outline">Retry</Button>
export const hint = <Text tone="muted">Connection lost</Text>

// @ts-expect-error Keep unsupported application-specific states out of the primitive.
export const invalid = <Button variant="checkout">Buy</Button>
