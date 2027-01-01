import { useState, type CSSProperties } from 'react'
import { Switch } from './index'

const label: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 'var(--ns-space-sm)',
  maxInlineSize: '100%',
  font: 'var(--ns-label)',
  overflowWrap: 'anywhere',
}

export function Notifications() {
  return (
    <label style={label}>
      <Switch />
      <span>Email notifications</span>
    </label>
  )
}

export function Controlled() {
  const [enabled, setEnabled] = useState(true)

  return (
    <label style={label}>
      <Switch checked={enabled} onCheckedChange={setEnabled} />
      <span>Automatically generate transcripts for new recordings</span>
    </label>
  )
}

export function Disabled() {
  return (
    <label style={label}>
      <Switch defaultChecked disabled />
      <span>Workspace notifications</span>
    </label>
  )
}
