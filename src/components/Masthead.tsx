import { Link } from 'react-router-dom'
import { usePaperStore, levelFromXp, levelTitle, visibleStreak } from '@/core/store'
import { daysBetween, prettyDate, useToday } from '@/core/day'
import { ProgressRing } from './ProgressRing'
import type { AppDefinition } from '@/core/types'

interface Props {
  ritualsDone: number
  ritualsTotal: number
  headerApps: AppDefinition[]
}

export function Masthead({ ritualsDone, ritualsTotal, headerApps }: Props) {
  const today = useToday()
  const xp = usePaperStore((s) => s.xp)
  const streakCount = usePaperStore((s) => s.streakCount)
  const streakLastDay = usePaperStore((s) => s.streakLastDay)
  const firstOpenDay = usePaperStore((s) => s.firstOpenDay)
  const { level, into, toNext, progress } = levelFromXp(xp)
  const streak = visibleStreak(streakCount, streakLastDay, today)
  const issue = daysBetween(firstOpenDay, today) + 1

  return (
    <header className="relative mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
      <div className="absolute right-4 top-6 flex gap-2 sm:top-8">
        {headerApps.map((app) => (
          <Link
            key={app.id}
            to={app.route}
            className="rounded-pill bg-butter px-4 py-2 text-sm font-semibold text-ink shadow-soft transition hover:-translate-y-0.5 hover:shadow-card"
          >
            {app.title}
          </Link>
        ))}
      </div>

      <h1 className="pt-10 text-center font-script text-5xl text-paper drop-shadow-[0_3px_0_rgb(18_48_43_/_0.18)] sm:pt-2 sm:text-7xl">
        Your Daily Paper
      </h1>
      <p className="mt-2 text-center text-base font-medium text-ink sm:text-lg">
        Issue {issue} <span className="mx-1 opacity-50">|</span> {prettyDate()}
      </p>

      <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-4 rounded-card bg-paper/70 px-4 py-3 shadow-soft backdrop-blur sm:gap-6">
        <ProgressRing done={ritualsDone} total={ritualsTotal} />
        <div className="min-w-[160px] flex-1">
          <div className="flex items-baseline justify-between">
            <span className="font-hand text-2xl font-bold leading-none">
              Lv {level} · {levelTitle(level)}
            </span>
            <span className="text-xs font-semibold text-ink-soft">
              {into}/{toNext} XP
            </span>
          </div>
          <div
            className="mt-2 h-3 overflow-hidden rounded-pill bg-ink/10"
            role="progressbar"
            aria-label="Experience toward next level"
            aria-valuemin={0}
            aria-valuemax={toNext}
            aria-valuenow={into}
          >
            <div className="h-full rounded-pill bg-cobalt transition-[width] duration-700" style={{ width: `${progress * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-ink-soft">{xp} XP total · +25 per ritual</p>
        </div>
        <div className="flex flex-col items-center px-2" aria-label={`${streak} day streak`}>
          <span className="text-3xl leading-none" aria-hidden="true">
            {streak > 0 ? '🔥' : '🕯️'}
          </span>
          <span className="mt-1 font-hand text-xl font-bold leading-none">{streak} day{streak === 1 ? '' : 's'}</span>
          <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">streak</span>
        </div>
      </div>
    </header>
  )
}
