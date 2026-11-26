/**
 * Daily 5x5 nonogram. Seeded by the day key so everyone (and every refresh)
 * gets the same puzzle, and verified to be solvable by pure line logic.
 */
export const SIZE = 5
export type Cell = 'empty' | 'filled' | 'x'

export interface Puzzle {
  solution: boolean[][]
  rowClues: number[][]
  colClues: number[][]
  seed: number
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function hashKey(key: string): number {
  let h = 2166136261
  for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return h >>> 0
}

export function cluesFor(line: boolean[]): number[] {
  const out: number[] = []
  let run = 0
  for (const v of line) {
    if (v) run++
    else if (run) {
      out.push(run)
      run = 0
    }
  }
  if (run) out.push(run)
  return out.length ? out : [0]
}

/** Every boolean line of `len` that matches `clue`. */
function placements(len: number, clue: number[]): boolean[][] {
  if (clue.length === 1 && clue[0] === 0) return [Array(len).fill(false)]
  const out: boolean[][] = []
  const go = (pos: number, ci: number, acc: boolean[]) => {
    if (ci === clue.length) {
      out.push([...acc, ...Array(len - pos).fill(false)])
      return
    }
    const remaining = clue.slice(ci + 1).reduce((a, b) => a + b + 1, 0)
    for (let start = pos; start + clue[ci] + remaining <= len; start++) {
      const next = [...acc, ...Array(start - pos).fill(false), ...Array(clue[ci]).fill(true)]
      if (ci < clue.length - 1) next.push(false)
      go(next.length, ci + 1, next)
    }
  }
  go(0, 0, [])
  return out
}

type Known = boolean | null

function solveLine(known: Known[], clue: number[]): Known[] | null {
  const ok = placements(known.length, clue).filter((p) => p.every((v, i) => known[i] === null || known[i] === v))
  if (ok.length === 0) return null
  return known.map((_, i) => (ok.every((p) => p[i]) ? true : ok.every((p) => !p[i]) ? false : null))
}

/** Returns true when line logic alone fully determines the grid. */
export function solvableByLogic(rowClues: number[][], colClues: number[][]): boolean {
  let grid: Known[][] = Array.from({ length: SIZE }, () => Array(SIZE).fill(null))
  for (let iter = 0; iter < 20; iter++) {
    let changed = false
    for (let r = 0; r < SIZE; r++) {
      const next = solveLine(grid[r], rowClues[r])
      if (!next) return false
      if (next.some((v, c) => v !== grid[r][c])) changed = true
      grid[r] = next
    }
    for (let c = 0; c < SIZE; c++) {
      const col = grid.map((row) => row[c])
      const next = solveLine(col, colClues[c])
      if (!next) return false
      next.forEach((v, r) => {
        if (grid[r][c] !== v) changed = true
        grid[r][c] = v
      })
    }
    if (grid.every((row) => row.every((v) => v !== null))) return true
    if (!changed) return false
  }
  return false
}

export function dailyPuzzle(dayKey: string): Puzzle {
  const base = hashKey(dayKey)
  for (let attempt = 0; attempt < 500; attempt++) {
    const seed = (base + attempt * 7919) >>> 0
    const rnd = mulberry32(seed)
    const solution = Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => rnd() < 0.55))
    const filled = solution.flat().filter(Boolean).length
    if (filled < 9 || filled > 18) continue
    const rowClues = solution.map(cluesFor)
    const colClues = Array.from({ length: SIZE }, (_, c) => cluesFor(solution.map((row) => row[c])))
    if (solvableByLogic(rowClues, colClues)) return { solution, rowClues, colClues, seed }
  }
  // Practically unreachable; a known-good fallback keeps the game playable.
  const solution = [
    [true, true, false, true, true],
    [true, false, false, false, true],
    [false, false, true, false, false],
    [true, false, false, false, true],
    [true, true, false, true, true],
  ]
  return {
    solution,
    rowClues: solution.map(cluesFor),
    colClues: Array.from({ length: SIZE }, (_, c) => cluesFor(solution.map((row) => row[c]))),
    seed: 0,
  }
}

export function isSolved(cells: Cell[], solution: boolean[][]): boolean {
  return solution.flat().every((want, i) => (cells[i] === 'filled') === want)
}
