import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ProjectsState {
  resolvedIds: string[]
  toggleResolved: (id: string) => void
}

export const useProjectsStore = create<ProjectsState>()(
  persist(
    (set, get) => ({
      resolvedIds: [],
      toggleResolved: (id) =>
        set({
          resolvedIds: get().resolvedIds.includes(id) ? get().resolvedIds.filter((x) => x !== id) : [...get().resolvedIds, id],
        }),
    }),
    { name: 'daily-paper:projects:v1' },
  ),
)
