import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AppShell } from '@/components/AppShell'
import { Sheet } from '@/components/Sheet'
import type { AppDefinition } from '@/core/types'
import { useToday, useNow } from '@/core/day'
import { useRitual } from '@/core/hooks'
import { popConfetti } from '@/core/confetti'
import { dailyPuzzle, isSolved, SIZE, type Cell } from './puzzle'
import { useNonogramStore } from './store'

type Mode = 'fill' | 'x'

export function NonogramPage({ app }: { app: AppDefinition }) {
  const today = useToday()
  const puzzle = dailyPuzzle(today)
  const progress = useNonogramStore((s) => s.byDay[today]) ?? useNonogramStore.getState().get(today)
  const { setCell, markSolved, reset } = useNonogramStore()
  const { done, markDone } = useRitual(app.id)
  const [mode, setMode] = useState<Mode>('fill')
  const now = useNow(1000)

  // Win detection
  useEffect(() => {
    if (!progress.solved && progress.moves > 0 && isSolved(progress.cells, puzzle.solution)) {
      markSolved(today)
      popConfetti()
      if (!done) markDone()
    }
  }, [progress, puzzle.solution, today, markSolved, done, markDone])

  const tap = (i: number, forceX = false) => {
    if (progress.solved) return
    const cur = progress.cells[i]
    const useX = forceX || mode === 'x'
    const next: Cell = useX ? (cur === 'x' ? 'empty' : 'x') : cur === 'filled' ? 'empty' : 'filled'
    setCell(today, i, next)
  }

  const elapsed = progress.startedAt
    ? Math.max(0, Math.floor(((progress.solvedAt ?? now.getTime()) - progress.startedAt) / 1000))
    : 0
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0')
  const ss = String(elapsed % 60).padStart(2, '0')

  const rowOk = (r: number) => progress.cells.slice(r * SIZE, r * SIZE + SIZE).map((c) => c === 'filled')
  const rowDone = (r: number) => rowOk(r).every((v, c) => v === puzzle.solution[r][c])
  const colDone = (c: number) => puzzle.solution.every((row, r) => (progress.cells[r * SIZE + c] === 'filled') === row[c])

  return (
    <AppShell
      app={app}
      aside={
        <span className="rounded-pill bg-paper px-3 py-1.5 font-mono text-sm font-bold text-ink shadow-soft" aria-label="Timer">
          {mm}:{ss}
        </span>
      }
    >
      <div className="grid gap-5 md:grid-cols-5">
        <Sheet className="md:col-span-3">
          <p className="text-center font-serif text-lg font-bold uppercase tracking-[0.25em]">Nonogram · {today}</p>
          <p className="mt-1 text-center text-sm text-ink-soft">
            Numbers are the lengths of filled runs in that row or column, in order. Fill the grid to match.
          </p>

          <div
            className="mx-auto mt-5 grid w-full max-w-[360px] gap-1"
            style={{ gridTemplateColumns: `minmax(44px,auto) repeat(${SIZE}, 1fr)` }}
            role="grid"
            aria-label="Nonogram grid"
          >
            <div className="contents" role="row">
              <div role="columnheader" aria-label="Row clues" />
              {puzzle.colClues.map((clue, c) => (
                <div
                  key={c}
                  role="columnheader"
                  className={`flex flex-col items-center justify-end pb-1 font-mono text-sm font-bold leading-tight ${
                    colDone(c) ? 'text-ink-soft/50 line-through' : 'text-ink'
                  }`}
                  aria-label={`Column ${c + 1} clues ${clue.join(' ')}`}
                >
                  {clue.map((n, i) => (
                    <span key={i}>{n}</span>
                  ))}
                </div>
              ))}
            </div>
            {puzzle.solution.map((_, r) => (
              <div key={r} className="contents" role="row">
                <div
                  role="rowheader"
                  className={`flex items-center justify-end gap-1.5 pr-2 font-mono text-sm font-bold ${
                    rowDone(r) ? 'text-ink-soft/50 line-through' : 'text-ink'
                  }`}
                  aria-label={`Row ${r + 1} clues ${puzzle.rowClues[r].join(' ')}`}
                >
                  {puzzle.rowClues[r].map((n, i) => (
                    <span key={i}>{n}</span>
                  ))}
                </div>
                {Array.from({ length: SIZE }, (_, c) => {
                  const i = r * SIZE + c
                  const state = progress.cells[i]
                  return (
                    <motion.button
                      key={c}
                      type="button"
                      role="gridcell"
                      aria-label={`Row ${r + 1} column ${c + 1}, ${state === 'filled' ? 'filled' : state === 'x' ? 'crossed out' : 'empty'}`}
                      onClick={() => tap(i)}
                      onContextMenu={(e) => {
                        e.preventDefault()
                        tap(i, true)
                      }}
                      whileTap={{ scale: 0.9 }}
                      disabled={progress.solved}
                      className={`flex aspect-square items-center justify-center rounded-md border-2 text-xl font-bold transition-colors ${
                        state === 'filled'
                          ? 'border-maroon bg-maroon text-paper'
                          : state === 'x'
                            ? 'border-ink/15 bg-paper-deep text-ink-soft'
                            : 'border-ink/15 bg-white hover:bg-lime'
                      } ${progress.solved ? 'cursor-default' : ''}`}
                    >
                      {state === 'x' ? '×' : ''}
                    </motion.button>
                  )
                })}
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <div role="radiogroup" aria-label="Tap mode" className="flex rounded-pill bg-paper-deep p-1">
              {(['fill', 'x'] as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={mode === m}
                  onClick={() => setMode(m)}
                  className={`rounded-pill px-4 py-1.5 text-sm font-semibold ${mode === m ? 'bg-ink text-paper' : 'text-ink'}`}
                >
                  {m === 'fill' ? 'Fill' : 'Mark ×'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => reset(today)}
              className="rounded-pill bg-paper-deep px-4 py-1.5 text-sm font-semibold text-ink"
            >
              Reset
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-ink-soft">Tip: right-click a cell to mark × in any mode.</p>
        </Sheet>

        <Sheet className="md:col-span-2">
          {progress.solved ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <p className="font-script text-4xl text-maroon">Solved!</p>
              <p className="mt-2 font-hand text-2xl font-semibold">
                {mm}:{ss} · {progress.moves} moves
              </p>
              <p className="mt-3 text-sm text-ink-soft">Ritual marked done, +25 XP. Come back tomorrow for a new grid.</p>
            </motion.div>
          ) : (
            <>
              <p className="font-hand text-2xl font-bold">Today's game</p>
              <ul className="mt-2 space-y-1.5 text-sm text-ink-soft">
                <li>A new 5×5 appears every day at midnight (Toronto).</li>
                <li>Every puzzle is checked to be solvable with logic alone, no guessing.</li>
                <li>Solving it marks the ritual done automatically.</li>
              </ul>
              <p className="mt-4 text-sm text-ink-soft">{progress.moves} moves so far.</p>
            </>
          )}
          <hr className="my-4 border-ink/10" />
          <p className="text-xs text-ink-soft">
            Up next: more games (Devil's Plan style), difficulty levels, and a brain-training streak. See ROADMAP.
          </p>
        </Sheet>
      </div>
    </AppShell>
  )
}
