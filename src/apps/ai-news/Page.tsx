import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition } from '@/core/types'
import { BRIEFS, LEAD, SECONDARY } from './data'
import { TONE_BG } from './tones'
import { prettyDate } from '@/core/day'

export function AiNewsPage({ app }: { app: AppDefinition }) {
  return (
    <AppShell app={app}>
      <Sheet className="bg-white">
        <div className="flex items-baseline justify-between border-b-4 border-double border-ink pb-2">
          <p className="font-serif text-3xl font-black tracking-tight text-maroon">AI News</p>
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{prettyDate()} · Mock edition</p>
        </div>

        <article className="mt-5 grid gap-5 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wide text-maroon">{LEAD.kicker}</p>
            <h2 className="mt-1 font-serif text-3xl font-black leading-tight">{LEAD.headline}</h2>
            <p className="mt-2 text-base text-ink-soft">{LEAD.dek}</p>
            <p className="mt-2 text-xs font-semibold text-ink-soft">{LEAD.source}</p>
          </div>
          <div className="flex items-center justify-center rounded-md bg-ink/10 font-sans text-3xl font-black tracking-[0.25em] md:col-span-2">
            ANTHROP\C
          </div>
        </article>

        <div className="mt-6 grid gap-5 border-t border-ink/15 pt-5 md:grid-cols-2">
          {SECONDARY.map((s) => (
            <article key={s.id}>
              <div className={`h-28 rounded-md ${TONE_BG[s.tone]}`} aria-hidden="true" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-maroon">{s.kicker}</p>
              <h3 className="font-serif text-xl font-black leading-tight">{s.headline}</h3>
              <p className="mt-1 text-sm text-ink-soft">{s.dek}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">{s.source}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-6 border-t border-ink/15 pt-4 font-serif text-lg font-black">In brief</h3>
        <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {BRIEFS.map((b) => (
            <li key={b.id} className="flex gap-2 text-sm">
              <span className="font-bold uppercase tracking-wide text-maroon">{b.kicker}</span>
              <span className="font-serif font-semibold">{b.headline}</span>
            </li>
          ))}
        </ul>
      </Sheet>
      <p className="mt-4 text-sm text-ink-soft">
        Phase 2: this page reads Superlearn's AI News view instead of the mock stories above.
      </p>
    </AppShell>
  )
}
