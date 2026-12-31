import { Text } from './index'

export function Default() {
  return <Text>Field recordings</Text>
}

export function Muted() {
  return <Text tone="muted">Last edited yesterday</Text>
}

export function LongValue() {
  return <Text>field-recordings_2026-05-10_stereo_mixdown_24bit_48kHz.wav</Text>
}
