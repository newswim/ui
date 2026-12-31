import { useRef } from 'react'
import { Dialog } from './index'

export function Default() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <div ref={container}>
      <Dialog.Root>
        <Dialog.Trigger>View export details</Dialog.Trigger>
        <Dialog.Portal container={container}>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>Export details</Dialog.Title>
            <Dialog.Description>Your selection will be exported as a WAV file.</Dialog.Description>
            <Dialog.Close>Done</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}

export function LongContent() {
  const container = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  return (
    <div ref={container}>
      <Dialog.Root>
        <Dialog.Trigger>Read the complete notes for the recording</Dialog.Trigger>
        <Dialog.Portal container={container}>
          <Dialog.Backdrop />
          <Dialog.Popup initialFocus={title}>
            <Dialog.Title ref={title} tabIndex={-1}>
              Recording notes
            </Dialog.Title>
            <Dialog.Description>
              Review these notes before sharing this recording.
            </Dialog.Description>
            <p>File: community-archive-interview-selection-session-02-2026-12-31.wav</p>
            <p>
              The room tone changes after the break. Compare the two sections at the same volume so
              that the difference in background noise is easier to hear.
            </p>
            <p>
              At the end of the interview, both speakers finish before the equipment is moved. Leave
              enough room for the end of the conversation when setting the export range.
            </p>
            <p>Check the date and spelling in the recording description before sharing.</p>
            <Dialog.Close>Close notes</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}

export function FileName() {
  const container = useRef<HTMLDivElement>(null)

  return (
    <div ref={container}>
      <Dialog.Root>
        <Dialog.Trigger>Copy file name</Dialog.Trigger>
        <Dialog.Portal container={container}>
          <Dialog.Backdrop />
          <Dialog.Popup>
            <Dialog.Title>File name</Dialog.Title>
            <Dialog.Description>Select the file name to copy it.</Dialog.Description>
            <p>
              <input
                style={{ maxInlineSize: '100%', boxSizing: 'border-box' }}
                aria-label="File name"
                readOnly
                value="field-recording.wav"
                onFocus={(event) => event.currentTarget.select()}
              />
            </p>
            <Dialog.Close>Done</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}
