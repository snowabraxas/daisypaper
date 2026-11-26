import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { SIZE, type Cell } from './puzzle'

interface DayProgress {
  cells: Cell[]
  solved: boolean
  moves: number
  startedAt: number | null
  solvedAt: number | null
}

const fresh = (): DayProgress => ({
  cells: Array(SIZE * SIZE).fill('empty'),
  solved: false,
  moves: 0,
  startedAt: null,
  solvedAt: null,
})

interface NonogramState {
  byDay: Record<string, DayProgress>
  get: (day: string) => DayProgress
  setCell: (day: string, index: number, value: Cell) => void
  markSolved: (day: string) => void
  reset: (day: string) => void
}

export const useNonogramStore = create<NonogramState>()(
  persist(
    (set, getState) => ({
      byDay: {},
      get: (day) => getState().byDay[day] ?? fresh(),
      setCell: (day, index, value) => {
        const p = getState().byDay[day] ?? fresh()
        if (p.solved) return
        const cells = [...p.cells]
        cells[index] = value
        set({ byDay: { ...getState().byDay, [day]: { ...p, cells, moves: p.moves + 1, startedAt: p.startedAt ?? Date.now() } } })
      },
      markSolved: (day) => {
        const p = getState().byDay[day] ?? fresh()
        set({ byDay: { ...getState().byDay, [day]: { ...p, solved: true, solvedAt: Date.now() } } })
      },
      reset: (day) => set({ byDay: { ...getState().byDay, [day]: fresh() } }),
    }),
    { name: 'daily-paper:nonogram:v1' },
  ),
)
