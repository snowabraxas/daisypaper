/**
 * Schedule data source. The page and signal only talk to `scheduleSource`,
 * so plugging in Google Calendar later = implement ScheduleSource and swap the export.
 */
export interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  kind: 'meeting' | 'focus' | 'personal'
  location?: string
}

export interface ScheduleSource {
  /** Events for the current month and today, relative to `now`. */
  getEvents(now: Date): CalendarEvent[]
}

// Anchor once per session so countdowns actually tick down.
const anchor = new Date()
const inMinutes = (m: number) => new Date(anchor.getTime() + m * 60_000)

function onDay(day: number, hour: number, minute = 0, now = anchor): Date {
  return new Date(now.getFullYear(), now.getMonth(), day, hour, minute)
}

export const mockScheduleSource: ScheduleSource = {
  getEvents(now) {
    const today = now.getDate()
    return [
      { id: 'e1', title: 'Atlas weekly sync', start: inMinutes(23), end: inMinutes(53), kind: 'meeting', location: 'Meet' },
      { id: 'e2', title: 'Miso design review', start: inMinutes(140), end: inMinutes(185), kind: 'meeting', location: 'Room 3' },
      { id: 'e3', title: 'Deep work: Morning brief spec', start: inMinutes(200), end: inMinutes(290), kind: 'focus' },
      { id: 'e4', title: 'Evening walk', start: inMinutes(420), end: inMinutes(465), kind: 'personal' },
      { id: 'm1', title: 'Board prep', start: onDay(3, 10), end: onDay(3, 11), kind: 'meeting' },
      { id: 'm2', title: 'Miso launch', start: onDay(12, 9), end: onDay(12, 17), kind: 'focus' },
      { id: 'm3', title: 'Dentist', start: onDay(15, 14), end: onDay(15, 15), kind: 'personal' },
      { id: 'm4', title: 'Atlas retro', start: onDay(Math.min(today + 2, 28), 15), end: onDay(Math.min(today + 2, 28), 16), kind: 'meeting' },
      { id: 'm5', title: 'Flight home', start: onDay(27, 18), end: onDay(27, 22), kind: 'personal' },
    ]
  },
}

/** Swap this one line to use a real calendar. */
export const scheduleSource: ScheduleSource = mockScheduleSource

export function nextMeeting(events: CalendarEvent[], now: Date): CalendarEvent | undefined {
  return events
    .filter((e) => e.kind === 'meeting' && e.start.getTime() > now.getTime())
    .sort((a, b) => a.start.getTime() - b.start.getTime())[0]
}

export function minutesUntil(date: Date, now: Date): number {
  return Math.max(0, Math.round((date.getTime() - now.getTime()) / 60_000))
}
