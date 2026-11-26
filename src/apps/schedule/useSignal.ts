import type { Signal } from '@/core/signals'
import { useNow } from '@/core/day'
import { minutesUntil, nextMeeting, scheduleSource } from './adapter'

/** Urgent when a meeting starts within the hour; info when one is later today. */
export function useScheduleSignal(): Signal {
  const now = useNow(30_000)
  const next = nextMeeting(scheduleSource.getEvents(now), now)
  if (!next) return { level: 'none' }
  const mins = minutesUntil(next.start, now)
  const sameDay = next.start.toDateString() === now.toDateString()
  if (mins <= 60) return { level: 'urgent', label: `Next meeting in ${mins} min` }
  if (sameDay) {
    const t = next.start.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    return { level: 'info', label: `Next meeting at ${t}` }
  }
  return { level: 'none' }
}
