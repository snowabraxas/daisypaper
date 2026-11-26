import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { dayKey, daysBetween } from './day'

export const XP_PER_RITUAL = 25
export const XP_PAPER_COMPLETE_BONUS = 100
export const XP_PER_LEVEL = 100

interface PaperState {
  xp: number
  /** dayKey -> app ids marked done that day */
  doneByDay: Record<string, string[]>
  streakCount: number
  /** Last day (key) that counted toward the streak */
  streakLastDay: string | null
  /** Day the "Paper complete" bonus was awarded, to award once per day */
  bonusDay: string | null
  /** First day the Paper was opened; drives the issue number */
  firstOpenDay: string

  markDone: (appId: string) => void
  unmarkDone: (appId: string) => void
  awardXp: (amount: number) => void
  awardPaperBonus: () => boolean
  resetAll: () => void
}

export const usePaperStore = create<PaperState>()(
  persist(
    (set, get) => ({
      xp: 0,
      doneByDay: {},
      streakCount: 0,
      streakLastDay: null,
      bonusDay: null,
      firstOpenDay: dayKey(),

      markDone: (appId) => {
        const today = dayKey()
        const todayList = get().doneByDay[today] ?? []
        if (todayList.includes(appId)) return

        // Streak: consecutive days with >= 1 ritual
        let { streakCount, streakLastDay } = get()
        if (streakLastDay !== today) {
          const gap = streakLastDay ? daysBetween(streakLastDay, today) : Infinity
          streakCount = gap === 1 ? streakCount + 1 : 1
          streakLastDay = today
        }

        set({
          doneByDay: { ...get().doneByDay, [today]: [...todayList, appId] },
          xp: get().xp + XP_PER_RITUAL,
          streakCount,
          streakLastDay,
        })
      },

      unmarkDone: (appId) => {
        const today = dayKey()
        const todayList = get().doneByDay[today] ?? []
        if (!todayList.includes(appId)) return
        set({
          doneByDay: { ...get().doneByDay, [today]: todayList.filter((id) => id !== appId) },
          xp: Math.max(0, get().xp - XP_PER_RITUAL),
        })
      },

      awardXp: (amount) => set({ xp: get().xp + amount }),

      awardPaperBonus: () => {
        const today = dayKey()
        if (get().bonusDay === today) return false
        set({ bonusDay: today, xp: get().xp + XP_PAPER_COMPLETE_BONUS })
        return true
      },

      resetAll: () =>
        set({ xp: 0, doneByDay: {}, streakCount: 0, streakLastDay: null, bonusDay: null }),
    }),
    { name: 'daily-paper:v1' },
  ),
)

/* ---------- Derived helpers (pure) ---------- */

export function levelFromXp(xp: number) {
  const level = Math.floor(xp / XP_PER_LEVEL) + 1
  const into = xp % XP_PER_LEVEL
  return { level, into, toNext: XP_PER_LEVEL, progress: into / XP_PER_LEVEL }
}

/** Streak as the user should see it: 0 if the chain is already broken. */
export function visibleStreak(count: number, lastDay: string | null, today: string): number {
  if (!lastDay) return 0
  const gap = daysBetween(lastDay, today)
  return gap <= 1 ? count : 0
}

export function levelTitle(level: number): string {
  const titles = ['Newsprint', 'Paperboy', 'Columnist', 'Editor', 'Publisher', 'Press Baron']
  return titles[Math.min(level - 1, titles.length - 1)]
}
