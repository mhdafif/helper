import { createFileRoute, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

import { shortLinkRepository } from '@/features/shortener/shortener.repository'

const resolveShortLinkServerFn = createServerFn({ method: 'GET' })
  .inputValidator((data: { code: string }) => data)
  .handler(async ({ data }) => {
    const link = await shortLinkRepository.findByCode(data.code)

    if (!link) {
      return null
    }

    if (link.expiresAt && link.expiresAt.getTime() < Date.now()) {
      return null
    }

    await shortLinkRepository.incrementClicks(data.code)

    return { targetUrl: link.targetUrl }
  })

export const Route = createFileRoute('/s/$code')({
  loader: async ({ params }) => {
    const link = await resolveShortLinkServerFn({ data: { code: params.code } })

    if (!link) {
      return { missing: true }
    }

    throw redirect({ href: link.targetUrl })
  },
  component: ShortLinkMissingPage,
})

function ShortLinkMissingPage() {
  return (
    <main className="page-wrap px-4 pb-8 pt-12">
      <section className="card-shell mx-auto max-w-xl rounded-3xl p-8 text-center">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          Link not found
        </p>
        <h1 className="mb-3 text-3xl font-extrabold text-slate-950">Short link unavailable</h1>
        <p className="text-slate-600">This short link does not exist or has expired.</p>
      </section>
    </main>
  )
}
