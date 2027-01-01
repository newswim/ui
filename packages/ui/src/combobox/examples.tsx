import { useId, useRef } from 'react'
import { Label } from '../label'
import { Combobox } from './index'

const formats = ['AAC', 'FLAC', 'MP3', 'Opus', 'WAV']

const destinations = [
  'CommunityArchiveRecordingMastersAndPreservationCopies',
  'Interviews and talks',
  'Field recordings and room tone',
  'Radio broadcasts and station logs',
  'Public programs and lectures',
  'Transcripts and caption files',
  'Photographs and contact sheets',
  'Restoration work in progress',
]

function Picker({
  label,
  items,
  empty,
  disabled,
  defaultValue,
}: {
  label: string
  items: string[]
  empty: string
  disabled?: boolean
  defaultValue?: string
}) {
  const id = useId()
  const scope = useRef<HTMLDivElement>(null)

  return (
    <div ref={scope} style={{ display: 'grid', gap: 'var(--ns-space-xs)' }}>
      <Label htmlFor={id}>{label}</Label>
      <Combobox.Root items={items} disabled={disabled} defaultValue={defaultValue}>
        <Combobox.InputGroup>
          <Combobox.Input id={id} />
          <Combobox.Trigger aria-label={`Show ${label.toLowerCase()} options`}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Combobox.Trigger>
        </Combobox.InputGroup>
        <Combobox.Portal container={scope}>
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Empty>{empty}</Combobox.Empty>
              <Combobox.List>
                {(item: string) => (
                  <Combobox.Item key={item} value={item}>
                    {item}
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  )
}

export function Default() {
  return <Picker label="Export format" items={formats} empty="No formats found." />
}

export function LongOptions() {
  return (
    <Picker
      label="Archive destination"
      items={destinations}
      empty="No destinations found."
      defaultValue="Interviews and talks"
    />
  )
}

export function Disabled() {
  return <Picker label="Source format" items={formats} empty="No formats found." disabled />
}
