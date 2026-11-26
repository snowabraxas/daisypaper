import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import type { AppDefinition, CardLayout } from '@/core/types'
import type { Signal } from '@/core/signals'
import { themeVars } from '@/core/theme'
import { DoneSticker } from './DoneSticker'

interface Props {
  app: AppDefinition
  signal: Signal
  done: boolean
}

/* Tailwind only emits classes it can see, so spans are static maps. Mobile is a 2-column grid. */
const DESKTOP_COLS: Record<CardLayout['cols'], string> = {
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  12: 'lg:col-span-12',
}
const MOBILE_COLS: Record<1 | 2, string> = { 1: 'col-span-1', 2: 'col-span-2' }
const ROWS: Record<CardLayout['rows'], string> = {
  3: 'row-span-3',
  4: 'row-span-4',
  5: 'row-span-4 lg:row-span-5',
  6: 'row-span-4 lg:row-span-6',
}

function gridClasses({ cols, rows, mobileCols }: CardLayout): string {
  const mobile = mobileCols ?? (cols >= 6 ? 2 : 1)
  return `${MOBILE_COLS[mobile]} ${DESKTOP_COLS[cols]} ${ROWS[rows]}`
}

export function StickerCard({ app, signal, done }: Props) {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const [hover, setHover] = useState(false)

  // Parallax tilt following the cursor (spring-smoothed)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 220, damping: 22 })
  const rotateY = useSpring(ry, { stiffness: 220, damping: 22 })

  const onMove = (e: React.MouseEvent) => {
    if (reduceMotion || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ry.set(px * 8)
    rx.set(-py * 8)
  }
  const onLeave = () => {
    setHover(false)
    rx.set(0)
    ry.set(0)
  }

  const urgent = signal.level === 'urgent'
  const bare = app.chrome === 'bare'
  const label = `${app.title}${urgent && signal.label ? `. ${signal.label}` : ''}${done ? '. Done today' : ''}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className={`flex min-h-0 ${gridClasses(app.layout)}`}
      style={{ perspective: 1200 }}
    >
      <motion.button
        ref={ref}
        type="button"
        aria-label={label}
        onClick={() => navigate(app.route)}
        onMouseMove={onMove}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={onLeave}
        onFocus={() => setHover(true)}
        onBlur={onLeave}
        layoutId={`card-${app.id}`}
        style={{ ...themeVars(app.theme), rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ scale: hover ? 1.02 : 1, y: hover ? -6 : 0 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`group relative flex min-h-0 w-full cursor-pointer flex-col overflow-hidden text-left ${
          bare ? 'rounded-card' : `themed rounded-card ${hover ? 'shadow-lift' : 'shadow-card'}`
        }`}
      >
        {/* The visual content is decorative for assistive tech; the button's aria-label carries the name. */}
        <div aria-hidden="true" className="flex min-h-0 flex-1 flex-col">
          <app.Card app={app} signal={signal} done={done} />
        </div>

        {app.showLabel !== false && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-3.5 z-10 rounded-pill px-2.5 py-1 text-[19px] font-bold leading-none tracking-tight"
            style={{ color: 'var(--app-ink)', backgroundColor: 'var(--app-bg)' }}
          >
            {app.title}
          </span>
        )}

        {urgent && (
          <span className="absolute left-4 top-4 z-20 flex items-center gap-2">
            <span className="relative flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-urgent opacity-75 motion-safe:animate-pulse-dot" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-urgent" />
            </span>
            {signal.count !== undefined && (
              <span className="rounded-pill bg-urgent px-2 py-0.5 text-xs font-bold text-white shadow-soft">{signal.count}</span>
            )}
          </span>
        )}
        {!urgent && signal.level === 'info' && signal.count !== undefined && signal.count > 0 && (
          <span className="absolute left-4 top-4 z-20 rounded-pill bg-ink px-2 py-0.5 text-xs font-bold text-paper shadow-soft">
            {signal.count} new
          </span>
        )}

        {done && <DoneSticker />}
      </motion.button>
    </motion.div>
  )
}
