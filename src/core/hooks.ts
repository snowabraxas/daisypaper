import { useCallback } from 'react'
import { usePaperStore } from './store'
import { useToday } from './day'

/** Stable empty list so selectors never return a fresh array (would re-render forever). */
const EMPTY: string[] = []

/** Is this app marked done today? Plus a toggle. */
export function useRitual(appId: string) {
  const today = useToday()
  const done = usePaperStore((s) => (s.doneByDay[today] ?? EMPTY).includes(appId))
  const markDone = usePaperStore((s) => s.markDone)
  const unmarkDone = usePaperStore((s) => s.unmarkDone)
  const toggle = useCallback(() => (done ? unmarkDone(appId) : markDone(appId)), [done, appId, markDone, unmarkDone])
  return {
    done,
    markDone: useCallback(() => markDone(appId), [markDone, appId]),
    unmarkDone: useCallback(() => unmarkDone(appId), [unmarkDone, appId]),
    toggle,
  }
}

export function useDoneToday(): string[] {
  const today = useToday()
  return usePaperStore((s) => s.doneByDay[today] ?? EMPTY)
}
