import { Link } from 'react-router-dom'
import type { AppDefinition } from '@/core/types'
import type { Signal } from '@/core/signals'

interface Item {
  app: AppDefinition
  signal: Signal
}

export function NeedsYou({ items }: { items: Item[] }) {
  const urgent = items.filter((i) => i.signal.level === 'urgent')
  const info = items.filter((i) => i.signal.level === 'info')

  return (
    <section aria-label="Needs you today" className="mx-auto mt-6 max-w-6xl px-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-hand text-2xl font-bold">Needs you today</span>
        <span className="sr-only">:</span>
        {urgent.length === 0 && info.length === 0 && (
          <span className="rounded-pill bg-paper/70 px-3 py-1 text-sm font-medium text-ink-soft">Nothing pressing. Enjoy the paper ☕</span>
        )}
        {urgent.map(({ app, signal }) => (
          <Link
            key={app.id}
            to={app.route}
            className="group inline-flex items-center gap-2 rounded-pill bg-maroon px-3 py-1.5 text-sm font-semibold text-paper shadow-soft transition hover:-translate-y-0.5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-paper opacity-70 motion-safe:animate-pulse-dot" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-paper" />
            </span>
            {signal.label ?? app.title}
          </Link>
        ))}
        {info.map(({ app, signal }) => (
          <Link
            key={app.id}
            to={app.route}
            className="inline-flex items-center gap-2 rounded-pill bg-paper px-3 py-1.5 text-sm font-semibold text-ink shadow-soft transition hover:-translate-y-0.5"
          >
            {signal.label ?? app.title}
          </Link>
        ))}
      </div>
    </section>
  )
}
