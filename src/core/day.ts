import { useEffect, useState } from 'react'

/** The Paper resets at local midnight in this zone. */
export const TIME_ZONE = 'America/Toronto'

const keyFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/** 'YYYY-MM-DD' for the given instant, in the Paper's time zone. */
export function dayKey(date: Date = new Date()): string {
  return keyFormatter.format(date)
}

export function yesterdayKey(date: Date = new Date()): string {
  return dayKey(new Date(date.getTime() - 24 * 60 * 60 * 1000))
}

/** Day difference between two day keys (b - a), in whole days. */
export function daysBetween(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number)
  const [by, bm, bd] = b.split('-').map(Number)
  const ua = Date.UTC(ay, am - 1, ad)
  const ub = Date.UTC(by, bm - 1, bd)
  return Math.round((ub - ua) / 86_400_000)
}

/** Pretty date for the masthead, e.g. "November 24". */
export function prettyDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, month: 'long', day: 'numeric' }).format(date)
}

/** Re-renders the caller when the Toronto day rolls over. */
export function useToday(): string {
  const [today, setToday] = useState(() => dayKey())
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = dayKey()
      setToday((prev) => (prev === now ? prev : now))
    }, 30_000)
    return () => window.clearInterval(id)
  }, [])
  return today
}

/** Ticks every `ms` so time-based UI (countdowns) stays fresh. */
export function useNow(ms = 30_000): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), ms)
    return () => window.clearInterval(id)
  }, [ms])
  return now
}
