import type { CardProps } from '@/core/types'
import { LEAD, SECONDARY } from './data'
import { TONE_BG } from './tones'

export function AiNewsCard(_: CardProps) {
  return (
    <div className="flex h-full flex-col p-4 sm:p-5">
      <p className="font-serif text-2xl font-black tracking-tight text-maroon">AI News</p>
      <p className="mt-2 line-clamp-2 font-serif text-sm font-bold leading-snug text-ink">{LEAD.headline}</p>
      <div className="mt-3 flex h-16 items-center justify-center rounded-md bg-ink/10 font-sans text-xl font-black tracking-[0.2em] text-ink">
        ANTHROP\C
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {SECONDARY.map((s) => (
          <div key={s.id} className="min-w-0">
            <div className={`h-9 rounded-md ${TONE_BG[s.tone]}`} aria-hidden="true" />
            <p className="mt-1 line-clamp-2 font-serif text-[10px] font-bold leading-tight">{s.headline}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
