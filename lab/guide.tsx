import { Sample } from './content'
import { link, type View } from './navigation'
import readme from '../README.md?raw'
import tokens from '../packages/foundations/tokens.css?raw'

const palette = ['surface', 'ink', 'muted', 'action', 'on-action', 'focus']
const spaces = ['2xs', 'xs', 'sm', 'md', 'lg']

function token(name: string) {
  return tokens
    .split('--ns-' + name + ':')[1]!
    .split(';')[0]!
    .trim()
}

function Colors() {
  return (
    <>
      <p>
        Choose colors by their role. Pair text with its intended background and check contrast in
        both themes.
      </p>
      {(['light', 'dark'] as const).map((scheme) => (
        <section key={scheme}>
          <h2>{scheme === 'light' ? 'Light' : 'Dark'}</h2>
          <div className="palette" data-scheme={scheme}>
            {palette.map((name) => (
              <div key={name}>
                <div className="swatch" style={{ background: 'var(--ns-' + name + ')' }} />
                <code>--ns-{name}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
      <h2>Color pairs</h2>
      <p>
        Use <code>--ns-ink</code> or <code>--ns-muted</code> on <code>--ns-surface</code>. Put{' '}
        <code>--ns-on-action</code> on a filled <code>--ns-action</code> control. Reserve{' '}
        <code>--ns-focus</code> for focus indicators.
      </p>
    </>
  )
}

function Typography() {
  return (
    <>
      <p>
        Apply each type role with the CSS <code>font</code> shorthand. The surrounding HTML
        determines the heading level and reading order.
      </p>
      {[
        ['title', 'Recording details'],
        ['body', 'Choose a format for the exported recording.'],
        ['label', 'Export format'],
      ].map(([name, sample]) => (
        <div key={name} className="type-sample">
          <div style={{ font: 'var(--ns-' + name + ')' }}>{sample}</div>
          <code>--ns-{name}</code> <code>{token(name!)}</code>
        </div>
      ))}
      <h2>Emphasis</h2>
      <p>
        Use <code>--ns-strong-weight</code> to emphasize text within an existing role. Keep spacing
        separate from typography.
      </p>
    </>
  )
}

function Spacing({ view }: { view: View }) {
  return (
    <>
      <p>
        Use the spacing scale for gaps and padding. The bars show the actual distance at your
        current text size.
      </p>
      {spaces.map((size) => (
        <div key={size} className="distance">
          <code>--ns-space-{size}</code>
          <code>{token('space-' + size)}</code>
          <div style={{ width: 'var(--ns-space-' + size + ')' }} />
        </div>
      ))}
      <h2>Control density</h2>
      <p>
        Set <code>data-density="compact"</code> on a group of controls to change their minimum
        height and horizontal padding. Compare both densities in the{' '}
        <a href={link({ ...view, slug: 'button' })}>Button examples</a>.
      </p>
      <Sample code={'<div data-density="compact">\n  <Button>Save changes</Button>\n</div>'} />
    </>
  )
}

export function Guide({ view }: { view: View }) {
  const { slug } = view

  return (
    <div className="prose guide">
      {slug === 'installation' && (
        <>
          <p>
            Newswim UI is a React 19 design system. Its packages are currently private to the
            workspace. To try the examples locally, use Node 24 or 26 and pnpm 12.4.2.
          </p>
          <Sample
            code={`git clone https://github.com/newswim/ui.git
cd ui
pnpm install --frozen-lockfile
pnpm dev`}
          />
          <h2>Use a component</h2>
          <p>
            Run <code>pnpm build</code> to generate package entries and types. Load the shared
            tokens once in your app. Import each component by its public subpath with a bundler that
            supports CSS.
          </p>
          <Sample code={readme.split('```tsx')[1]!.split('```')[0]!.trim()} />
          <h2>Run the checks</h2>
          <Sample
            code={`pnpm exec playwright install --with-deps chromium --only-shell
pnpm check`}
          />
        </>
      )}
      {slug === 'composition' && (
        <>
          <p>
            Use the <code>render</code> prop to attach behavior to an existing control. A dialog
            trigger and a button can share one focus target.
          </p>
          <Sample
            code={`import { Button } from '@newswim/ui/button'
import { Dialog } from '@newswim/ui/dialog'

export function Settings() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" />}>
        Export settings
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Export settings</Dialog.Title>
          <Dialog.Close>Done</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}`}
          />
          <h2>Preserve the control</h2>
          <p>
            Forward props, event handlers and the ref when composing a custom control. Check that a
            single activation opens the dialog and Escape returns focus to its trigger.
          </p>
          <p>
            The{' '}
            <a href="https://github.com/newswim/ui/blob/main/lab/navigation.tsx">
              documentation header
            </a>{' '}
            uses this pattern to combine Tooltip with Button. It also uses Combobox for search and
            Dialog for the mobile menu.
          </p>
        </>
      )}
      {slug === 'principles' && (
        <>
          <p>
            Start with a real task and the smallest useful call site. Prefer native elements when
            they already provide the behavior people need.
          </p>
          <h2>Keep the application in control</h2>
          <p>
            Use children and slots for content. Products supply icons, copy, routing and business
            logic. Shared primitives handle interaction, focus and visual states.
          </p>
          <h2>Design for variation</h2>
          <p>
            Use the shared theme roles and test narrow layouts, larger text, right-to-left content
            and keyboard navigation. Try the example controls on any component page.
          </p>
          <h2>Keep imports independent</h2>
          <p>
            Import each component from its own path. Each entry includes its own CSS. Static content
            can render without importing interactive components.
          </p>
          <a href="https://github.com/newswim/ui/blob/main/.agents/skills/newswim-ui/references/principles.md">
            Read the contribution principles
          </a>
        </>
      )}
      {slug === 'color' && <Colors />}
      {slug === 'typography' && <Typography />}
      {slug === 'spacing' && <Spacing view={view} />}
      {slug === 'theming' && (
        <>
          <p>
            Load the foundations once. Set <code>data-scheme</code> on the document element for a
            global theme or on a container for a local theme.
          </p>
          <Sample
            code={`import '@newswim/foundations/tokens.css'

document.documentElement.dataset.scheme = 'dark'`}
          />
          <h2>Override a role</h2>
          <p>
            Use application CSS to override a role where it changes. Set the complete type role to
            choose a new title face.
          </p>
          <Sample
            code={`.editor {
  --ns-title: 600 1.25rem/1.3 Georgia, serif;
  --ns-control-radius: 0.25rem;
  --ns-shadow-popup: none;
}`}
          />
          <h2>Portals</h2>
          <p>
            A popup inherits styles from its DOM ancestors. Pass a container ref to{' '}
            <code>Portal</code> to keep the popup in the same theme as its trigger. Try the{' '}
            <a href={link({ ...view, slug: 'dialog' })}>Dialog examples</a> with a different theme
            from the site.
          </p>
          <a href="https://github.com/newswim/ui/blob/main/packages/foundations/tokens.css">
            View all tokens
          </a>
        </>
      )}
    </div>
  )
}
