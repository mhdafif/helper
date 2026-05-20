import { createFileRoute } from '@tanstack/react-router'

import { tools } from '@/features/tools/tools'

export const Route = createFileRoute('/')({ component: HomePage })

function HomePage() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
          Utility workspace
        </p>
        <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
          Fast helper tools in one clean place.
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Generate QR codes, shorten links, format developer data, and find small
          utilities quickly from a searchable card grid.
        </p>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <a
            key={tool.id}
            href={tool.path}
            className="card-shell group rounded-3xl p-6 text-left no-underline"
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {tool.category}
              </span>
              <span className="text-sm font-semibold text-emerald-700 group-hover:text-emerald-800">
                Open tool
              </span>
            </div>
            <h2 className="mb-2 text-xl font-bold text-slate-950">{tool.name}</h2>
            <p className="mb-5 text-sm leading-6 text-slate-600">{tool.description}</p>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-200 px-2.5 py-1 text-xs text-slate-500"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </section>
    </main>
  )
}
