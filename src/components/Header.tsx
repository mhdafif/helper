import { Link } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

import { filterTools } from '@/features/tools/tools'

export default function Header() {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const results = filterTools(query).slice(0, 4)

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl">
      <nav className="page-wrap flex flex-col gap-3 py-4 lg:flex-row lg:items-center">
        <h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm text-emerald-800 no-underline shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Helper Tools
          </Link>
        </h2>

        <div className="relative w-full lg:mx-auto lg:max-w-xl">
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search tools by name or description..."
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-28 text-sm text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-lg border border-slate-200 bg-white px-2 py-1 font-mono text-xs text-slate-500 sm:inline-flex">
            Ctrl/Cmd K
          </span>

          {query.trim() ? (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
              {results.length ? (
                results.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.path}
                    className="block border-b border-slate-100 px-4 py-3 no-underline last:border-b-0 hover:bg-emerald-50"
                  >
                    <span className="block text-sm font-semibold text-slate-950">
                      {tool.name}
                    </span>
                    <span className="block text-xs text-slate-500">
                      {tool.description}
                    </span>
                  </a>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-slate-500">No tools found.</div>
              )}
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-3 text-sm font-semibold text-slate-600 lg:ml-auto">
          <Link
            to="/"
            className="rounded-full px-3 py-2 no-underline hover:bg-slate-100"
            activeProps={{
              className:
                'rounded-full bg-emerald-50 px-3 py-2 text-emerald-700 no-underline',
            }}
          >
            Home
          </Link>
          <Link
            to="/shortener"
            className="rounded-full px-3 py-2 no-underline hover:bg-slate-100"
            activeProps={{
              className:
                'rounded-full bg-emerald-50 px-3 py-2 text-emerald-700 no-underline',
            }}
          >
            Shortener
          </Link>
        </div>
      </nav>
    </header>
  )
}
