import { createFileRoute } from '@tanstack/react-router'
import { createServerFn, useServerFn } from '@tanstack/react-start'
import { getRequestHeader } from '@tanstack/react-start/server'
import { useState } from 'react'

import { createShortLink } from '@/features/shortener/shortener.service'
import { shortLinkRepository } from '@/features/shortener/shortener.repository'
import { createShortLinkSchema } from '@/features/shortener/shortener.schema'
import { shortenerRateLimiter } from '@/server/security/rate-limit'

const createShortLinkServerFn = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => createShortLinkSchema.parse(data))
  .handler(async ({ data }) => {
    const clientKey = getClientKey()
    const rateLimit = shortenerRateLimiter.check(clientKey)

    if (!rateLimit.allowed) {
      throw new Error('Too many short links created. Try again later.')
    }

    const link = await createShortLink({
      targetUrl: data.targetUrl,
      repository: shortLinkRepository,
    })

    return {
      code: link.code,
      targetUrl: link.targetUrl,
      shortPath: `/s/${link.code}`,
    }
  })

function getClientKey() {
  return (
    getRequestHeader('x-forwarded-for')?.split(',')[0]?.trim() ||
    getRequestHeader('x-real-ip') ||
    'unknown-client'
  )
}

export const Route = createFileRoute('/shortener')({ component: ShortenerPage })

function ShortenerPage() {
  const createLink = useServerFn(createShortLinkServerFn)
  const [targetUrl, setTargetUrl] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Awaited<ReturnType<typeof createLink>> | null>(null)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setPending(true)

    try {
      const created = await createLink({ data: { targetUrl } })
      setResult(created)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not create short link.')
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="page-wrap px-4 pb-8 pt-12">
      <section className="card-shell mx-auto max-w-3xl rounded-3xl p-6 sm:p-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
          Link tool
        </p>
        <h1 className="mb-3 text-3xl font-extrabold text-slate-950">URL Shortener</h1>
        <p className="mb-6 text-slate-600">
          Create a short internal redirect backed by PostgreSQL. Public and private-network
          URL safety checks run before storage.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <input
            value={targetUrl}
            onChange={(event) => setTargetUrl(event.target.value)}
            placeholder="https://example.com/very/long/url"
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
          <button
            type="submit"
            disabled={pending}
            className="rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? 'Creating...' : 'Shorten'}
          </button>
        </form>

        {error ? <p className="mt-4 text-sm font-semibold text-red-600">{error}</p> : null}

        {result ? (
          <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
              Created
            </p>
            <a href={result.shortPath} className="text-lg font-bold text-emerald-800">
              {result.shortPath}
            </a>
            <p className="mt-2 text-sm text-slate-600">Redirects to {result.targetUrl}</p>
          </div>
        ) : null}
      </section>
    </main>
  )
}
