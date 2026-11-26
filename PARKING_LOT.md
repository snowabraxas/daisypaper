# Parking lot

Ideas noticed while building, not built. Pick from here when planning a phase.

## Home / board
- Bring back the handwritten annotations + curly arrows as an optional "scrapbook mode" toggle (removed in layout v2)
- Per-card `mobile` layout override (today phones use a fixed rule: cols >= 6 → full width, else half)
- Drag cards to rearrange the board and remember the layout (registry order is the fallback)
- "Shuffle" button that re-rolls card rotations for a fresh-scrapbook feel
- Seasonal boards: swap the mint background and masthead style by month
- Keyboard shortcuts: 1–9 open cards, `/` opens Wila
- Sound: a tiny paper-flip sound on card open (off by default)
- PWA manifest + offline so it opens like an app on the phone

## Gamification
- Achievements / badge sheet (first 7-day streak, 10 nonograms, first Paper-complete)
- Streak freeze token earned every 7 days (one skipped day forgiven)
- Weekly XP goal with its own ring
- XP multiplier when all rituals are done before noon
- Level titles are placeholders ("Newsprint" → "Press Baron"); rename to something personal

## Signals
- Snooze an urgent chip for an hour
- Signals with a `href` to deep-link straight into the item (a specific meeting, a specific PR)
- Priority ordering in the strip (meetings before project items)
- Browser notifications when a meeting is 5 minutes out

## Apps
- Opportunities: Wila-scored match percentage per role; calendar hold for interviews via the Schedule adapter
- Nonogram: hint button, undo, colour themes, share a result grid like Wordle
- Schedule: week view; "focus block" suggestions in gaps between meetings
- Projects: write back ("mark handled" posts a comment / changes status at the source)
- Product: swipe gestures on mobile (right = read, left = park)
- Journal: daily prompt could come from Wila based on your schedule and mood
- Reading: Goodreads / Kindle import; "pages today" micro-ritual
- Astrology: real transits via an API; store the intention you set each morning
- Sync: calendar overlay showing the phase on the Schedule card
- Comms: record audio in the browser and self-review with a rubric

## Engineering
- Lazy-load app pages with `React.lazy` once the bundle grows (currently one ~460 kB chunk)
- Unit tests for `puzzle.ts` (solver) and `store.ts` (streak math)
- Dev-only "time travel" switch to preview the midnight reset and streak breaks
- Export / import of localStorage state before the backend exists
- ESLint + Prettier config (not added to keep the setup minimal)
