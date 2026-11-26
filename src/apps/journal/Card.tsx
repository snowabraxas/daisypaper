import type { CardProps } from '@/core/types'
import { PROMPTS } from './prompts'
import { useToday } from '@/core/day'

/** Bare card: the typewriter sits straight on the board, with today's prompt typed on its sheet. */
export function JournalCard(_: CardProps) {
  const today = useToday()
  const prompt = PROMPTS[Number(today.slice(-2)) % PROMPTS.length]
  return (
    <div className="flex h-full w-full items-end justify-center">
      {/* Wrapper keeps the artwork's 404x617 ratio so the prompt stays on the sheet at any card size */}
      <div className="relative h-full max-w-full" style={{ aspectRatio: '404 / 617' }}>
        <img
          src="/art/journal.png"
          alt=""
          className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_18px_30px_rgb(18_48_43_/_0.35)]"
          loading="lazy"
        />
        <p className="absolute left-[22%] right-[20%] top-[16%] font-sans text-[13px] font-semibold leading-snug text-cobalt sm:text-[15px]">
          {prompt}
        </p>
      </div>
    </div>
  )
}
