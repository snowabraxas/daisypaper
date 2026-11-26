import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition } from '@/core/types'

/** Shared "Coming soon" page for every placeholder app, rendered in that app's theme. */
export function ComingSoon({ app }: { app: AppDefinition }) {
  const info = app.comingSoon ?? { blurb: 'This app is on the roadmap.', roadmap: [] }
  return (
    <AppShell app={app}>
      <div className="grid gap-5 md:grid-cols-5">
        <Sheet className="md:col-span-3">
          <p className="font-hand text-3xl font-bold">Coming soon</p>
          <p className="mt-2 text-base leading-relaxed">{info.blurb}</p>
          {app.isRitual && (
            <p className="mt-4 rounded-xl bg-lime px-4 py-3 text-sm">
              This is a daily ritual. Until the app exists, do it your way and tap <strong>Mark done today</strong> above to keep the
              streak alive.
            </p>
          )}
          {info.references && info.references.length > 0 && (
            <>
              <p className="mt-5 text-xs font-bold uppercase tracking-wide text-ink-soft">References</p>
              <ul className="mt-1 space-y-1 text-sm">
                {info.references.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noreferrer" className="font-semibold text-cobalt underline underline-offset-2">
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Sheet>
        <Sheet className="md:col-span-2">
          <p className="font-hand text-2xl font-bold">Roadmap</p>
          <ol className="mt-2 space-y-2">
            {info.roadmap.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink font-hand text-sm font-bold text-paper">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </Sheet>
      </div>
    </AppShell>
  )
}
