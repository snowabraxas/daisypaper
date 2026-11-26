import type { Signal } from '@/core/signals'
import { FEED } from './data'
import { useProductStore } from './store'

/** Unread count as an "info" signal (never urgent: reading is a pleasure, not a fire). */
export function useProductSignal(): Signal {
  const readIds = useProductStore((s) => s.readIds)
  const unread = FEED.filter((i) => !readIds.includes(i.id)).length
  if (unread === 0) return { level: 'none' }
  return { level: 'info', count: unread, label: `${unread} unread on Product` }
}
