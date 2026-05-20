import { createFileRoute } from '@tanstack/react-router'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/qr')({ component: QrPage })

function QrPage() {
  const [text, setText] = useState('https://example.com')
  const [dataUrl, setDataUrl] = useState('')

  useEffect(() => {
    let cancelled = false

    async function renderQrCode() {
      const nextDataUrl = await QRCode.toDataURL(text || ' ', {
        width: 320,
        margin: 2,
        color: {
          dark: '#064e3b',
          light: '#ffffff',
        },
      })

      if (!cancelled) {
        setDataUrl(nextDataUrl)
      }
    }

    void renderQrCode()

    return () => {
      cancelled = true
    }
  }, [text])

  return (
    <main className="page-wrap px-4 pb-8 pt-12">
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <section className="card-shell rounded-3xl p-6 sm:p-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
            Generator
          </p>
          <h1 className="mb-3 text-3xl font-extrabold text-slate-950">
            QR Code Generator
          </h1>
          <p className="mb-6 text-slate-600">
            Convert text or URLs into a QR code directly in your browser.
          </p>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={8}
            className="w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-900 outline-none focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          />
        </section>

        <aside className="card-shell flex flex-col items-center justify-center rounded-3xl p-6 text-center">
          {dataUrl ? (
            <img src={dataUrl} alt="Generated QR code" className="h-80 w-80 rounded-2xl" />
          ) : null}
          <p className="mt-4 text-sm text-slate-500">Generated locally. Nothing is uploaded.</p>
        </aside>
      </div>
    </main>
  )
}
