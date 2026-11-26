import type { Story } from './data'

/** Static class map: Tailwind only emits classes it can see literally in source. */
export const TONE_BG: Record<Story['tone'], string> = {
  ink: 'bg-ink/15',
  maroon: 'bg-maroon/20',
  cobalt: 'bg-cobalt/20',
  orange: 'bg-orange/25',
}
