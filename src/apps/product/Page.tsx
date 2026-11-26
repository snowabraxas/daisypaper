import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition } from '@/core/types'
import { FEED, KIND_ICON, THEMES, type Theme } from './data'
import { useProductStore } from './store'

type View = 'all' | 'unread' | 'parked' | Theme

export function ProductPage({ app }: { app: AppDefinition }) {
  const { readIds, parkedIds, themes, toggleRead, togglePark, setTheme } = useProductStore()
  const [view, setView] = useState<View>('unread')

  const visible = FEED.filter((item) => {
    if (view === 'all') return true
    if (view === 'unread') return !readIds.includes(item.id)
    if (view === 'parked') return parkedIds.includes(item.id)
    return themes[item.id] === view
  })
  const days = [...new Set(visible.map((i) => i.day))]
  const unread = FEED.length - readIds.length

  const views: { id: View; label: string }[] = [
    { id: 'unread', label: `Unread (${unread})` },
    { id: 'all', label: 'All' },
    { id: 'parked', label: `Parked (${parkedIds.length})` },
    ...THEMES.map((t) => ({ id: t as View, label: t })),
  ]

  return (
    <AppShell app={app}>
      <p className="mb-5 max-w-prose text-sm text-ink-soft">
        Your Superlearn feed. Mark items read, park them for later, or file them under a theme.
        Phase 2 plugs in the real feed; everything here is mock data.
      </p>

      <div role="tablist" aria-label="Feed view" className="mb-4 flex flex-wrap gap-2">
        {views.map((v) => (
          <button
            key={v.id}
            role="tab"
            type="button"
            aria-selected={view === v.id}
            onClick={() => setView(v.id)}
            className={`rounded-pill px-3 py-1.5 text-sm font-semibold transition ${
              view === v.id ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-paper-deep'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <Sheet>
        {days.length === 0 && <p className="font-hand text-2xl">Nothing here. Inbox zero feels good, doesn’t it?</p>}
        {days.map((day) => (
          <section key={day} className="mb-6 last:mb-0">
            <h2 className="mb-2 font-mono text-xs font-bold uppercase tracking-wide text-cobalt">{day}</h2>
            <ul className="space-y-2">
              <AnimatePresence initial={false}>
                {visible
                  .filter((i) => i.day === day)
                  .map((item) => {
                    const read = readIds.includes(item.id)
                    const parked = parkedIds.includes(item.id)
                    const theme = themes[item.id]
                    return (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className={`flex flex-col gap-3 rounded-xl border border-ink/10 bg-white px-4 py-3 sm:flex-row sm:items-start ${
                          read ? 'opacity-70' : ''
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif text-base font-bold leading-snug">
                            <span aria-hidden="true">{KIND_ICON[item.kind]} </span>
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-ink-soft">
                            {item.source} · {item.time}
                            {item.minutes ? ` · ${item.minutes} min` : ''}
                            {theme ? ` · ${theme}` : ''}
                          </p>
                          <p className="mt-1 text-sm text-ink-soft">{item.summary}</p>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-1.5">
                          <button
                            type="button"
                            aria-pressed={read}
                            onClick={() => toggleRead(item.id)}
                            className={`rounded-pill border px-2.5 py-1 text-xs font-semibold transition ${
                              read ? 'border-ink bg-ink text-paper' : 'border-ink/20 bg-paper hover:bg-paper-deep'
                            }`}
                          >
                            {read ? 'read' : 'unread'}
                          </button>
                          <button
                            type="button"
                            aria-pressed={parked}
                            onClick={() => togglePark(item.id)}
                            className={`rounded-pill border px-2.5 py-1 text-xs font-semibold transition ${
                              parked ? 'border-cobalt bg-cobalt text-paper' : 'border-ink/20 bg-paper hover:bg-paper-deep'
                            }`}
                          >
                            {parked ? 'Parked' : 'Park'}
                          </button>
                          <select
                            aria-label={`Theme for ${item.title}`}
                            value={theme ?? ''}
                            onChange={(e) => setTheme(item.id, (e.target.value || null) as Theme | null)}
                            className="rounded-pill border border-ink/20 bg-paper px-2.5 py-1 text-xs font-semibold"
                          >
                            <option value="">Theme</option>
                            {THEMES.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </div>
                      </motion.li>
                    )
                  })}
              </AnimatePresence>
            </ul>
          </section>
        ))}
      </Sheet>
    </AppShell>
  )
}
