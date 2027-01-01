import { useId } from 'react'
import { Switch } from '../switch'
import { Label } from './index'

function RecordingField({ label }: { label: string }) {
  const id = useId()

  return (
    <div style={{ display: 'grid', gap: 'var(--ns-space-xs)' }}>
      <Label htmlFor={id}>{label}</Label>
      <input
        id={id}
        style={{
          minInlineSize: 0,
          minBlockSize: 'var(--ns-control-height)',
          paddingInline: 'var(--ns-control-inset)',
          border: '1px solid var(--ns-muted)',
          borderRadius: 'var(--ns-control-radius)',
          background: 'var(--ns-surface)',
          color: 'var(--ns-ink)',
          font: 'var(--ns-body)',
        }}
      />
    </div>
  )
}

export function TextField() {
  return <RecordingField label="Recording title" />
}

export function WrappedSwitch() {
  return (
    <Label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--ns-space-sm)' }}>
      <Switch />
      <span>Email notifications</span>
    </Label>
  )
}

export function LongLabel() {
  return <RecordingField label="Title in CommunityArchiveRecordingMastersAndPreservationCopies" />
}
