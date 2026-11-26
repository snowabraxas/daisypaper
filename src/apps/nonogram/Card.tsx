import type { CardProps } from '@/core/types'
import { CardLabel } from '@/components/CardLabel'
import { useToday } from '@/core/day'
import { dailyPuzzle, SIZE } from './puzzle'
import { useNonogramStore } from './store'

export function NonogramCard({ done }: CardProps) {
  const today = useToday()
  const progress = useNonogramStore((s) => s.byDay[today])
  const puzzle = dailyPuzzle(today)
  const cells = progress?.cells ?? []
  const solved = progress?.solved ?? false

  return (
    <div className="flex h-full flex-col p-4 pt-10 sm:p-5 sm:pt-11">
      <div className="mx-auto w-full max-w-[220px] flex-1 rounded-xl bg-paper p-3 shadow-soft">
        <p className="text-center font-serif text-sm font-bold uppercase tracking-[0.2em] text-ink">Nonogram</p>
        <div
          className="mt-2 grid gap-[2px]"
          style={{ gridTemplateColumns: `auto repeat(${SIZE}, 1fr)` }}
          aria-hidden="true"
        >
          <div />
          {puzzle.colClues.map((c, i) => (
            <div key={i} className="text-center font-mono text-[9px] font-bold leading-tight text-ink-soft">
              {c.join(' ')}
            </div>
          ))}
          {puzzle.solution.map((row, r) => (
            <RowCells key={r} r={r} row={row} rowClue={puzzle.rowClues[r]} cells={cells} solved={solved} />
          ))}
        </div>
      </div>
      <div className="mt-auto pt-3">
        <CardLabel>{solved || done ? 'Solved today' : 'Play now'}</CardLabel>
      </div>
    </div>
  )
}

function RowCells({
  r,
  row,
  rowClue,
  cells,
  solved,
}: {
  r: number
  row: boolean[]
  rowClue: number[]
  cells: string[]
  solved: boolean
}) {
  return (
    <>
      <div className="pr-1 text-right font-mono text-[9px] font-bold leading-[18px] text-ink-soft">{rowClue.join(' ')}</div>
      {row.map((want, c) => {
        const state = solved ? (want ? 'filled' : 'x') : (cells[r * SIZE + c] ?? 'empty')
        return (
          <div
            key={c}
            className={`flex aspect-square items-center justify-center rounded-[2px] text-[10px] font-bold ${
              state === 'filled' ? 'bg-maroon' : 'bg-white text-ink-soft'
            }`}
          >
            {state === 'x' ? '×' : ''}
          </div>
        )
      })}
    </>
  )
}
