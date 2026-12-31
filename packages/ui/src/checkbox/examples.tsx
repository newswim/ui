import { useState, type ReactNode } from 'react'
import { Button } from '../button'
import { Checkbox, type CheckboxProps } from './index'

function LabeledCheckbox({ label, ...props }: CheckboxProps & { label: ReactNode }) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        maxInlineSize: '100%',
        font: 'var(--ns-body)',
        overflowWrap: 'anywhere',
      }}
    >
      <Checkbox {...props} />
      <span>{label}</span>
    </label>
  )
}

export function Default() {
  return <LabeledCheckbox label="Include captions" />
}

export function Checked() {
  return <LabeledCheckbox defaultChecked label="Include speaker names" />
}

export function FormReset() {
  const [includeNotes, setIncludeNotes] = useState(true)

  return (
    <form
      onReset={() => setIncludeNotes(true)}
      style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--ns-space-sm)' }}
    >
      <LabeledCheckbox
        name="notes"
        value="include"
        checked={includeNotes}
        onCheckedChange={setIncludeNotes}
        label="Include liner notes"
      />
      <Button type="reset" variant="outline">
        Reset
      </Button>
    </form>
  )
}

export function Mixed() {
  const [interview, setInterview] = useState(true)
  const [fieldNotes, setFieldNotes] = useState(false)

  return (
    <fieldset style={{ margin: 0, padding: 0, minInlineSize: 0, border: 0 }}>
      <legend>Recordings to include</legend>
      <LabeledCheckbox
        label="Select all recordings"
        checked={interview && fieldNotes}
        indeterminate={interview !== fieldNotes}
        onCheckedChange={(checked) => {
          setInterview(checked)
          setFieldNotes(checked)
        }}
      />
      <div style={{ display: 'grid', paddingInlineStart: 'var(--ns-space-md)' }}>
        <LabeledCheckbox label="Interview" checked={interview} onCheckedChange={setInterview} />
        <LabeledCheckbox label="Field notes" checked={fieldNotes} onCheckedChange={setFieldNotes} />
      </div>
    </fieldset>
  )
}

export function Disabled() {
  return <LabeledCheckbox defaultChecked disabled label="Keep the original recording" />
}

export function LongLabel() {
  return (
    <LabeledCheckbox label="Include all speaker names and timestamps in the transcript export" />
  )
}
