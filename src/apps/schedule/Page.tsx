import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition } from '@/core/types'
import { useNow } from '@/core/day'
import { minutesUntil, nextMeeting, scheduleSource, type CalendarEvent } from './adapter'

const KIND_CLASS: Record<CalendarEvent['kind'], string> = {
  meeting: 'bg-maroon text-paper',
  focus: 'bg-butter text-ink',
  personal: 'bg-sky text-ink',
}

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function SchedulePage({ app }: { app: AppDefinition }) {
  const now = useNow(15_000)
  const events = scheduleSource.getEvents(now)
  const next = nextMeeting(events, now)
  const todayEvents = events
    .filter((e) => e.start.toDateString() === now.toDateString())
    .sort((a, b) => a.start.getTime() - b.start.getTime())

  const monthName = now.toLocaleDateString('en-US', { month: 'long' })
  const first = new Date(now.getFullYear(), now.getMonth(), 1)
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
  const leading = first.getDay()
  const cells: (number | null)[] = [...Array(leading).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)
  const fmt = (d: Date) => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })

  return (
    <AppShell app={app}>
      <div className="grid gap-5 lg:grid-cols-5">
        <Sheet className="lg:col-span-2">
          <p className="font-hand text-2xl font-bold">Today</p>
          {next ? (
            <div className="mt-2 rounded-xl bg-maroon px-4 py-3 text-paper shadow-soft">
              <p className="text-xs font-bold uppercase tracking-wide opacity-80">Next meeting</p>
              <p className="font-hand text-3xl font-bold leading-tight">in {minutesUntil(next.start, now)} min</p>
              <p className="mt-1 text-sm font-semibold">
                {next.title} · {fmt(next.start)}
                {next.location ? ` · ${next.location}` : ''}
              </p>
            </div>
          ) : (
            <p className="mt-2 text-sm text-ink-soft">No more meetings today. Breathe.</p>
          )}
          <ol className="mt-4 space-y-2">
            {todayEvents.map((e) => {
              const past = e.end.getTime() < now.getTime()
              return (
                <li key={e.id} className={`flex items-start gap-3 ${past ? 'opacity-50' : ''}`}>
                  <span className="w-[4.5rem] shrink-0 pt-0.5 font-mono text-xs font-bold text-ink-soft">{fmt(e.start)}</span>
                  <span className={`rounded-md px-2 py-1 text-sm font-semibold ${KIND_CLASS[e.kind]}`}>{e.title}</span>
                </li>
              )
            })}
          </ol>
        </Sheet>

        <Sheet className="lg:col-span-3">
          <p className="text-center font-serif text-4xl font-black text-maroon">{monthName}</p>
          <div className="mt-3 grid grid-cols-7 gap-px overflow-hidden rounded-xl border border-ink/15 bg-ink/15 text-[11px]">
            {DOW.map((d) => (
              <div key={d} className="bg-paper px-1 py-1.5 text-center font-bold uppercase tracking-wide text-ink-soft">
                {d}
              </div>
            ))}
            {cells.map((day, i) => {
              const dayEvents = day ? events.filter((e) => e.start.getDate() === day && e.start.getMonth() === now.getMonth()) : []
              const isToday = day === now.getDate()
              return (
                <div key={i} className={`min-h-[60px] bg-white p-1 sm:min-h-[74px] ${day ? '' : 'bg-paper'}`}>
                  {day && (
                    <>
                      <span
                        className={`inline-block rounded-full px-1.5 text-[11px] font-bold ${isToday ? 'bg-maroon text-paper' : 'text-ink-soft'}`}
                      >
                        {String(day).padStart(2, '0')}
                      </span>
                      <ul className="mt-0.5 space-y-0.5">
                        {dayEvents.slice(0, 2).map((e) => (
                          <li key={e.id} className={`truncate rounded px-1 text-[10px] font-semibold ${KIND_CLASS[e.kind]}`}>
                            {e.title}
                          </li>
                        ))}
                        {dayEvents.length > 2 && <li className="text-[10px] text-ink-soft">+{dayEvents.length - 2}</li>}
                      </ul>
                    </>
                  )}
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-ink-soft">
            Mock calendar: the first events are anchored to when you opened the Paper so the countdown is real. Phase 2 connects
            your real calendar through <code>src/apps/schedule/adapter.ts</code>.
          </p>
        </Sheet>
      </div>
    </AppShell>
  )
}
