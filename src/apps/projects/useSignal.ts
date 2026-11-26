import type { Signal } from '@/core/signals'
import { projectsSource } from './adapter'
import { useProjectsStore } from './store'

export function useProjectsSignal(): Signal {
  const resolved = useProjectsStore((s) => s.resolvedIds)
  const waiting = projectsSource.getItems().filter((i) => i.waitingOnYou && !resolved.includes(i.id)).length
  if (waiting === 0) return { level: 'none' }
  return { level: 'urgent', count: waiting, label: `${waiting} item${waiting === 1 ? '' : 's'} waiting on you` }
}
