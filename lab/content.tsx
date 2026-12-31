import { Button } from '@newswim/ui/button'
import { Text } from '@newswim/ui/text'
import { useEffect, useState } from 'react'
import type { Part } from './highlight'
import { plainText, type ComponentDoc } from './catalog'
import { useScheme, type View } from './navigation'

export function Sample({ parts }: { parts: Part[] }) {
  const [feedback, setFeedback] = useState('Copy')

  useEffect(() => {
    if (feedback === 'Copy') return

    const timer = setTimeout(() => setFeedback('Copy'), 2200)

    return () => clearTimeout(timer)
  }, [feedback])

  async function copy() {
    try {
      await navigator.clipboard.writeText(plainText(parts))
      setFeedback('Copied')
    } catch {
      setFeedback('Copy failed')
    }
  }

  return (
    <div className="sample" data-density="compact">
      <Button className="copy" variant="outline" onClick={copy}>
        <span aria-live="polite">{feedback}</span>
      </Button>
      <pre>
        <code>
          {parts.map((part, index) =>
            typeof part === 'string' ? (
              part
            ) : (
              <span key={index} className={part[0]}>
                {part[1]}
              </span>
            ),
          )}
        </code>
      </pre>
    </div>
  )
}

function Prose({ blocks }: { blocks: string[] }) {
  return blocks.map((block, index) =>
    block.startsWith('## ') ? (
      <h2 key={index}>{block.slice(3)}</h2>
    ) : (
      <p key={index}>
        {block.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
      </p>
    ),
  )
}

type Props = { doc: ComponentDoc; view: View; update: (changes: Partial<View>) => void }

function Examples({ doc, view, update }: Props) {
  const theme = useScheme(view.theme)
  const dark = theme === 'dark'

  return (
    <div className="playground">
      <div className="preview-bar">
        <h2>Examples</h2>
        <fieldset aria-label="Example settings" className="settings">
          <label>
            <input
              type="checkbox"
              role="switch"
              aria-checked={dark}
              aria-label="Dark examples"
              checked={dark}
              onChange={() => update({ theme: dark ? 'light' : 'dark' })}
            />
            Dark
          </label>
          <label>
            <input
              type="checkbox"
              checked={view.compact}
              onChange={() => update({ compact: !view.compact })}
            />
            Compact
          </label>
          <label>
            <input type="checkbox" checked={view.rtl} onChange={() => update({ rtl: !view.rtl })} />
            RTL
          </label>
          <label>
            <input
              type="checkbox"
              checked={view.narrow}
              onChange={() => update({ narrow: !view.narrow })}
            />
            240 px
          </label>
        </fieldset>
      </div>
      <section
        aria-label={theme + ' examples'}
        className="sheet"
        data-scheme={theme}
        data-density={view.compact ? 'compact' : 'default'}
        dir={view.rtl ? 'rtl' : 'ltr'}
      >
        {doc.examples.map(({ name, Example }) => (
          <div className="specimen" key={name}>
            <Text tone="muted" className="caption">
              {name.replace(/([a-z])([A-Z])/g, '$1 $2')}
            </Text>
            <div className={view.narrow ? 'narrow' : undefined}>
              <Example />
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

function ImportCost({ doc }: { doc: ComponentDoc }) {
  const { measurement, contract } = doc
  const sizes = measurement ?? contract.maxGzipBytes

  return (
    <>
      <h2>{measurement ? 'Import size' : 'Import budget'}</h2>
      <p>
        {contract.client ? 'Client component' : 'Static component'} with{' '}
        {sizes.js.toLocaleString('en-US')} bytes of JavaScript and{' '}
        {sizes.css.toLocaleString('en-US')} bytes of CSS after gzip.
      </p>
      <Text tone="muted">
        {measurement
          ? 'Measured for this import alone, excluding React, React DOM and shared tokens.'
          : 'These are limits. Run pnpm check for measured sizes.'}
      </Text>
    </>
  )
}

export function ComponentPage(props: Props) {
  const { doc } = props

  return (
    <>
      <div className="lead">
        <Prose blocks={doc.summary} />
      </div>
      <Examples {...props} />
      <div className="prose">
        <h2>Usage</h2>
        <Sample parts={doc.parts} />
        <Prose blocks={doc.details} />
        <ImportCost doc={doc} />
      </div>
    </>
  )
}
