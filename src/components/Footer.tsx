export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-slate-200 px-4 pb-14 pt-10 text-slate-500">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {year} Helper Tools. Built for lightweight utilities.
        </p>
        <p className="m-0 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          TanStack Start + PostgreSQL
        </p>
      </div>
    </footer>
  )
}
