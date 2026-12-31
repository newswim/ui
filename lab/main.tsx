import '@newswim/foundations/tokens.css'
import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { examples } from '../harness/examples'
import './lab.css'

const names = [...new Set(examples.map((entry) => entry.component))].sort()
const title = (name: string) =>
  name.replace(/(^|-)(\w)/g, (_, space, letter) => (space ? ' ' : '') + letter.toUpperCase())
const label = (name: string) => name.replace(/([a-z])([A-Z])/g, '$1 $2')

function Lab() {
  const initial = location.hash.slice(1)
  const [selected, select] = useState(names.includes(initial) ? initial : names[0]!)
  const [compact, setCompact] = useState(false)
  const [rtl, setRtl] = useState(false)
  const [narrow, setNarrow] = useState(false)
  const cases = examples.filter((entry) => entry.component === selected)
  return (
    <>
      <header>
        <strong>
          <svg viewBox="0 0 34 24" width="34" height="24" aria-hidden="true">
            <path
              d="M1 9Q5 1 11 6T22 9T33 4M1 18Q5 10 11 15T22 18T33 13"
              stroke="currentColor"
              strokeWidth="3.5"
              fill="none"
            />
          </svg>
          newswim
        </strong>
        <span>Component lab</span>
      </header>
      <div className="workspace">
        <nav aria-label="Components">
          <h2>Components</h2>
          {names.map((name) => (
            <button
              key={name}
              aria-current={selected === name ? 'page' : undefined}
              onClick={() => {
                select(name)
                history.replaceState(null, '', '#' + name)
              }}
            >
              {title(name)}
            </button>
          ))}
        </nav>
        <main>
          <div className="intro">
            <div>
              <h1>{title(selected)}</h1>
              <code>@newswim/ui/{selected}</code>
            </div>
            <fieldset>
              <legend>Preview settings</legend>
              <label>
                <input
                  type="checkbox"
                  checked={compact}
                  onChange={(event) => setCompact(event.target.checked)}
                />{' '}
                Compact
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={rtl}
                  onChange={(event) => setRtl(event.target.checked)}
                />{' '}
                RTL
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={narrow}
                  onChange={(event) => setNarrow(event.target.checked)}
                />{' '}
                240 px
              </label>
            </fieldset>
          </div>
          <div className="schemes">
            {['light', 'dark'].map((scheme) => (
              <section key={scheme} aria-label={scheme + ' examples'}>
                <h2>{scheme}</h2>
                <div
                  className="sheet"
                  data-scheme={scheme}
                  data-density={compact ? 'compact' : 'default'}
                  dir={rtl ? 'rtl' : 'ltr'}
                >
                  {cases.map(({ name, Example }) => (
                    <div className="specimen" key={name}>
                      <div className="caption">{label(name)}</div>
                      <div className={narrow ? 'narrow' : undefined}>
                        <Example />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<Lab />)
