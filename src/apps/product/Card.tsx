import type { CardProps } from '@/core/types'
import { CardLabel } from '@/components/CardLabel'
import { FEED, KIND_ICON } from './data'
import { useProductStore } from './store'

export function ProductCard({ signal }: CardProps) {
  const readIds = useProductStore((s) => s.readIds)
  const items = FEED.slice(0, 5)
  return (
    <div className="relative flex h-full flex-col p-4 sm:p-5">
      <p className={`font-mono text-[11px] font-bold text-cobalt ${signal.count ? "pl-16" : ""}`}>yesterday</p>
      <ul className="mt-1 flex-1 space-y-1.5 overflow-hidden">
        {items.map((item) => {
          const read = readIds.includes(item.id)
          return (
            <li key={item.id} className="rounded-xl bg-white/70 px-3 py-2 shadow-soft">
              <p className={`line-clamp-1 font-serif text-[13px] font-bold leading-snug ${read ? 'text-ink-soft' : 'text-ink'}`}>
                <span aria-hidden="true">{KIND_ICON[item.kind]} </span>
                {item.title}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-ink-soft">
                {item.source} · {item.time} — {item.summary}
              </p>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 flex items-center justify-between">
        <CardLabel>Superlearn feed</CardLabel>
        {signal.count !== undefined && signal.count > 0 && (
          <span className="font-hand text-lg font-bold text-cobalt">{signal.count} to read</span>
        )}
      </div>
    </div>
  )
}
