import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import type { AppDefinition } from '@/core/types'
import { themeVars } from '@/core/theme'
import { useRitual } from '@/core/hooks'
import { popConfetti } from '@/core/confetti'

interface Props {
  app: AppDefinition
  children: React.ReactNode
  /** Optional element rendered beside the title (e.g. a timer). */
  aside?: React.ReactNode
}

const statusLabel: Record<AppDefinition['status'], string> = {
  live: 'Live',
  prototype: 'Prototype',
  placeholder: 'Coming soon',
}

/** Frame for every app page: themed background, back link, title, ritual toggle. */
export function AppShell({ app, children, aside }: Props) {
  const { done, toggle } = useRitual(app.id)

  useEffect(() => {
    document.title = `${app.title} · Your Daily Paper`
    return () => {
      document.title = 'Your Daily Paper'
    }
  }, [app.title])

  const onToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!done) {
      const r = e.currentTarget.getBoundingClientRect()
      popConfetti({ x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight })
    }
    toggle()
  }

  return (
    <motion.div
      layoutId={`card-${app.id}`}
      style={themeVars(app.theme)}
      transition={{ type: 'spring', stiffness: 220, damping: 28 }}
      className="themed min-h-dvh"
    >
      <motion.header
        layout="position"
        className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 pb-4 pt-5 sm:px-6"
      >
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-pill bg-paper px-3 py-1.5 text-sm font-semibold text-ink shadow-soft transition hover:-translate-x-0.5"
        >
          <span aria-hidden="true">←</span> Back to the Paper
        </Link>
        <span className="rounded-pill bg-paper/80 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-ink">
          {statusLabel[app.status]}
        </span>
        <div className="ml-auto flex items-center gap-2">
          {aside}
          {app.isRitual && (
            <button
              type="button"
              aria-pressed={done}
              onClick={onToggle}
              className={`rounded-pill px-4 py-2 text-sm font-bold shadow-soft transition hover:-translate-y-0.5 ${
                done ? 'bg-butter text-ink' : 'bg-ink text-paper'
              }`}
            >
              {done ? 'Done today ✓' : 'Mark done today · +25 XP'}
            </button>
          )}
        </div>
      </motion.header>

      <motion.main layout="position" className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <h1 className="font-script text-4xl sm:text-5xl">{app.title}</h1>
        <p className="mb-4 mt-1 font-hand text-2xl font-semibold opacity-80">{app.annotation}</p>
        {children}
      </motion.main>
    </motion.div>
  )
}
