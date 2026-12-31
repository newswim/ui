import { Button } from './index'

export function Default() {
  return <Button>Save changes</Button>
}

export function Outline() {
  return <Button variant="outline">Cancel</Button>
}

export function Disabled() {
  return <Button disabled>Unavailable</Button>
}

export function LongLabel() {
  return <Button>Download the complete collection of recordings</Button>
}
