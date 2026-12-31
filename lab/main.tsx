import '@newswim/foundations/tokens.css'
import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { components, pages } from './catalog'
import { ComponentPage } from './content'
import { Guide } from './guide'
import { Header, Navigation, link, remember, route, type View } from './navigation'
import './lab.css'

function Documentation() {
  const [view, setView] = useState(route)
  const page = pages.find(({ slug }) => slug === view.slug)!
  const doc = components.find(({ slug }) => slug === view.slug)

  useEffect(() => {
    function navigate() {
      setView(route())
      window.scrollTo(0, 0)
      document.querySelector('main')?.focus({ preventScroll: true })
    }

    window.addEventListener('hashchange', navigate)

    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    document.title = page.title + ' — Newswim UI'
  }, [page])

  function update(changes: Partial<View>) {
    const next = { ...view, ...changes }

    if (changes.theme) remember('examples', changes.theme)

    history.replaceState(null, '', link(next))
    setView(next)
  }

  return (
    <>
      <a
        href="#content"
        className="skip"
        onClick={(event) => {
          event.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header view={view} />
      <div className="frame workspace">
        <aside>
          <Navigation view={view} />
        </aside>
        <main id="content" tabIndex={-1}>
          <h1>{page.title}</h1>
          {doc ? (
            <ComponentPage key={view.slug} doc={doc} view={view} update={update} />
          ) : (
            <Guide key={view.slug} view={view} />
          )}
        </main>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<Documentation />)
