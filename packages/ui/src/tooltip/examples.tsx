import { useRef, useState } from 'react'
import { Checkbox } from '../checkbox'
import { Tooltip } from './index'

export function Default() {
  const container = useRef<HTMLDivElement>(null)
  const [muted, setMuted] = useState(false)

  return (
    <div ref={container}>
      <Tooltip.Root>
        <Tooltip.Trigger aria-pressed={muted} onClick={() => setMuted((value) => !value)}>
          Mute preview
        </Tooltip.Trigger>
        <Tooltip.Portal container={container}>
          <Tooltip.Positioner>
            <Tooltip.Popup>The exported file keeps its audio.</Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  )
}

export function LongDescription() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <div ref={container}>
      <Tooltip.Root>
        <Tooltip.Trigger
          render={({ 'aria-describedby': description, ...props }) => (
            <label
              {...props}
              style={{ display: 'inline-flex', alignItems: 'center', ...props.style }}
            >
              <Checkbox aria-describedby={description} />
              Include source name
            </label>
          )}
        />
        <Tooltip.Portal container={container}>
          <Tooltip.Positioner side="bottom" align="start">
            <Tooltip.Popup>
              Source file <bdi>community-archive-interview-selection-session-02-2026-12-31.wav</bdi>
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </div>
  )
}
