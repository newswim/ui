import { Button } from '@newswim/ui/button'
import { Combobox } from '@newswim/ui/combobox'
import { Dialog } from '@newswim/ui/dialog'
import { Tooltip } from '@newswim/ui/tooltip'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { groups, pages } from './catalog'

export type Scheme = 'light' | 'dark'

const browserTheme = matchMedia('(prefers-color-scheme: dark)')

function subscribe(listener: () => void) {
  browserTheme.addEventListener('change', listener)

  return () => browserTheme.removeEventListener('change', listener)
}

export function useScheme(override: Scheme | undefined): Scheme {
  const dark = useSyncExternalStore(subscribe, () => browserTheme.matches)

  return override ?? (dark ? 'dark' : 'light')
}

function preference(key: string): Scheme | undefined {
  try {
    const value = localStorage.getItem('newswim-ui.' + key)

    if (value === 'light' || value === 'dark') return value
  } catch {
    // Storage may be unavailable in a private browsing context.
  }

  return undefined
}

export function remember(key: string, scheme: Scheme) {
  try {
    localStorage.setItem('newswim-ui.' + key, scheme)
  } catch {
    // Both controls still work for the current page.
  }
}

export function route() {
  const [slug, query] = location.hash.slice(1).split('?')
  const params = new URLSearchParams(query)
  const theme = params.get('theme')

  const override: Scheme | undefined =
    theme === 'dark' || theme === 'light' ? theme : preference('examples')

  return {
    slug: pages.some((page) => page.slug === slug) ? slug! : 'button',
    theme: override,
    compact: params.has('compact'),
    rtl: params.has('rtl'),
    narrow: params.has('narrow'),
  }
}

export type View = ReturnType<typeof route>

export function link(view: View) {
  const params = new URLSearchParams()

  if (view.theme) params.set('theme', view.theme)

  for (const key of ['compact', 'rtl', 'narrow'] as const) {
    if (view[key]) params.set(key, '1')
  }

  return '#' + view.slug + (params.size ? '?' + params : '')
}

export function Navigation({ view, close }: { view: View; close?: () => void }) {
  return (
    <nav aria-label="Documentation">
      {groups.map((group) => (
        <div key={group.title}>
          <h2>{group.title}</h2>
          {group.pages.map(({ title, slug }) => (
            <a
              key={slug}
              href={link({ ...view, slug })}
              aria-current={view.slug === slug ? 'page' : undefined}
              onClick={close}
            >
              {title}
            </a>
          ))}
        </div>
      ))}
    </nav>
  )
}

const titles = pages.map(({ title }) => title)

function Search({ view }: { view: View }) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === 'k' &&
        !document.querySelector('[role="dialog"]')
      ) {
        event.preventDefault()
        ref.current?.focus()
        ref.current?.select()
      }
    }

    window.addEventListener('keydown', focusSearch)

    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  return (
    <div className="search" data-density="compact">
      <Combobox.Root
        autoHighlight
        items={titles}
        value={null}
        onValueChange={(title) => {
          const page = pages.find((item) => item.title === title)

          if (page) location.hash = link({ ...view, slug: page.slug })
        }}
      >
        <Combobox.InputGroup>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10" cy="10" r="6.5" />
            <path d="m15 15 6 6" />
          </svg>
          <Combobox.Input
            ref={ref}
            aria-label="Search docs"
            placeholder="Search docs"
            aria-keyshortcuts="Control+k Meta+k"
          />
          <kbd>{navigator.platform.includes('Mac') ? '⌘ K' : 'Ctrl K'}</kbd>
        </Combobox.InputGroup>
        <Combobox.Portal>
          <Combobox.Positioner className="search-results" align="end">
            <Combobox.Popup data-density="compact">
              <Combobox.Empty>No matching pages</Combobox.Empty>
              <Combobox.List>
                {(title: string) => (
                  <Combobox.Item value={title} key={title}>
                    {title}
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

export function Header({ view }: { view: View }) {
  const [open, setOpen] = useState(false)

  const [override, setTheme] = useState(() => preference('site'))
  const theme = useScheme(override)
  const dark = theme === 'dark'

  useLayoutEffect(() => {
    document.documentElement.dataset.scheme = theme
  }, [theme])

  function toggleTheme() {
    const next = dark ? 'light' : 'dark'

    setTheme(next)
    remember('site', next)
  }

  return (
    <header className="masthead">
      <div className="frame topbar">
        <div className="brand-group">
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="menu-button icon-action" aria-label="Open navigation">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop />
              <Dialog.Popup className="menu">
                <Dialog.Title>Documentation</Dialog.Title>
                <Dialog.Close className="menu-close icon-action" aria-label="Close navigation">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m5 5 14 14M5 19 19 5" />
                  </svg>
                </Dialog.Close>
                <Navigation view={view} close={() => setOpen(false)} />
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
          <a
            className="brand"
            href={link({ ...view, slug: 'button' })}
            aria-label="Newswim UI home"
          >
            <svg viewBox="0 0 34 24" aria-hidden="true">
              <path
                d="M1 9Q5 1 11 6T22 9T33 4M1 18Q5 10 11 15T22 18T33 13"
                stroke="currentColor"
                strokeWidth="3.5"
                fill="none"
              />
            </svg>
            newswim UI
          </a>
        </div>
        <div className="actions">
          <Search key={view.slug} view={view} />
          <a
            className="icon-action repository"
            href="https://github.com/newswim/ui"
            aria-label="Newswim UI on GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
              <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.14c-3.2.7-3.88-1.35-3.88-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.4-5.25 5.68.41.36.78 1.06.78 2.14v3.13c0 .3.2.66.79.55A11.5 11.5 0 0 0 12 .8Z" />
            </svg>
          </a>
          <Tooltip.Root>
            <Tooltip.Trigger
              aria-label="Dark site theme"
              aria-pressed={dark}
              onClick={toggleTheme}
              render={<Button variant="outline" className="icon-action" />}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {dark ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                  </>
                ) : (
                  <path d="M20.5 14.4A9.2 9.2 0 0 1 9.6 3.5a9 9 0 1 0 10.9 10.9Z" />
                )}
              </svg>
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>Switch site theme</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        </div>
      </div>
    </header>
  )
}
