import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Theme } from './data'

interface ProductState {
  readIds: string[]
  parkedIds: string[]
  themes: Record<string, Theme>
  toggleRead: (id: string) => void
  togglePark: (id: string) => void
  setTheme: (id: string, theme: Theme | null) => void
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      readIds: [],
      parkedIds: [],
      themes: {},
      toggleRead: (id) =>
        set({ readIds: get().readIds.includes(id) ? get().readIds.filter((x) => x !== id) : [...get().readIds, id] }),
      togglePark: (id) =>
        set({ parkedIds: get().parkedIds.includes(id) ? get().parkedIds.filter((x) => x !== id) : [...get().parkedIds, id] }),
      setTheme: (id, theme) => {
        const next = { ...get().themes }
        if (theme) next[id] = theme
        else delete next[id]
        set({ themes: next })
      },
    }),
    { name: 'daily-paper:product:v1' },
  ),
)
