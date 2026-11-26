import { motion } from 'framer-motion'

export type Filter = 'all' | 'urgent' | 'todo' | 'prototypes'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'urgent', label: 'Urgent' },
  { id: 'todo', label: 'To do' },
  { id: 'prototypes', label: 'Prototypes' },
]

export function FilterPills({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div role="tablist" aria-label="Filter cards" className="mx-auto mt-5 flex max-w-6xl flex-wrap gap-2 px-4">
      {FILTERS.map((f) => {
        const active = f.id === value
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={active}
            type="button"
            onClick={() => onChange(f.id)}
            className={`relative rounded-pill px-4 py-1.5 text-sm font-semibold transition ${
              active ? 'text-paper' : 'text-ink hover:bg-paper/60'
            }`}
          >
            {active && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-pill bg-ink"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative">{f.label}</span>
          </button>
        )
      })}
    </div>
  )
}
