import { AnimatePresence, motion } from 'framer-motion'
import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition, ColorToken } from '@/core/types'
import { KIND_LABEL, projectsSource } from './adapter'
import { useProjectsStore } from './store'

const COLOR_BAR: Record<ColorToken, string> = {
  mint: 'bg-mint', ink: 'bg-ink', paper: 'bg-paper', maroon: 'bg-maroon', cobalt: 'bg-cobalt', lime: 'bg-lime',
  sky: 'bg-sky', orange: 'bg-orange', cream: 'bg-cream', butter: 'bg-butter', plum: 'bg-plum', forest: 'bg-forest', white: 'bg-white',
}

export function ProjectsPage({ app }: { app: AppDefinition }) {
  const projects = projectsSource.getProjects()
  const items = projectsSource.getItems()
  const { resolvedIds, toggleResolved } = useProjectsStore()
  const waiting = items.filter((i) => i.waitingOnYou && !resolvedIds.includes(i.id))

  return (
    <AppShell app={app}>
      <p className="mb-5 max-w-prose text-sm text-paper/90">
        {waiting.length > 0
          ? `${waiting.length} thing${waiting.length === 1 ? ' is' : 's are'} waiting on you. Clear them and the urgent dot goes away.`
          : 'Nothing is waiting on you. Nice.'}
      </p>
      <div className="grid gap-5 md:grid-cols-3">
        {projects.map((p) => {
          const mine = items.filter((i) => i.projectId === p.id)
          return (
            <Sheet key={p.id} className="flex flex-col p-0 sm:p-0">
              <div className={`h-3 rounded-t-card ${COLOR_BAR[p.color]}`} aria-hidden="true" />
              <div className="flex-1 p-5">
                <h2 className="font-hand text-3xl font-bold leading-none">{p.name}</h2>
                <p className="mt-1 text-sm text-ink-soft">{p.summary}</p>
                <p className="mt-2 rounded-md bg-paper-deep px-2 py-1 text-xs font-semibold">Next: {p.nextMilestone}</p>
                <ul className="mt-4 space-y-2">
                  <AnimatePresence initial={false}>
                    {mine.map((item) => {
                      const resolved = resolvedIds.includes(item.id)
                      const hot = item.waitingOnYou && !resolved
                      return (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className={`rounded-xl border px-3 py-2 ${hot ? 'border-maroon/40 bg-white' : 'border-ink/10 bg-white/60'} ${
                            resolved ? 'opacity-60' : ''
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className={`mt-0.5 shrink-0 rounded-pill px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                hot ? 'bg-maroon text-paper' : 'bg-paper-deep text-ink-soft'
                              }`}
                            >
                              {KIND_LABEL[item.kind]}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className={`text-sm font-semibold leading-snug ${resolved ? 'line-through' : ''}`}>{item.title}</p>
                              <p className="text-xs text-ink-soft">
                                {item.from} · {item.age} ago
                              </p>
                            </div>
                          </div>
                          {item.waitingOnYou && (
                            <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs font-semibold">
                              <input type="checkbox" checked={resolved} onChange={() => toggleResolved(item.id)} className="h-4 w-4 accent-maroon" />
                              {resolved ? 'Handled' : 'Mark handled'}
                            </label>
                          )}
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ul>
              </div>
            </Sheet>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-paper/80">
        Mock data. Phase 2 connects Linear / Notion / GitHub through <code>src/apps/projects/adapter.ts</code>.
      </p>
    </AppShell>
  )
}
