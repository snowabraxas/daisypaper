# Your Daily Paper

A personal, gamified daily hub. The home page ("the Paper") is a mint board where every card is a
doorway into its own mini-app. Rituals earn XP, keep a streak, and completing everything fires confetti.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Other scripts:

| Command            | What it does                         |
| ------------------ | ------------------------------------ |
| `npm run build`    | Type-checks and builds to `dist/`    |
| `npm run preview`  | Serves the production build locally  |
| `npm run typecheck`| TypeScript only, no build            |

## Stack

Vite + React 19 + TypeScript, Tailwind CSS v4, Framer Motion, React Router 7, Zustand (persisted to
localStorage). No backend yet.

## How it is organised

```
src/
  apps/
    registry.ts          <- THE list of apps. The home page renders from this and nothing else.
    product/             <- one folder per app (Card.tsx, Page.tsx, data, hooks)
    nonogram/
    schedule/
    ...
  core/
    types.ts             <- AppDefinition, Signal, theme tokens
    signals.ts           <- Signal interface
    store.ts             <- XP, rituals done per day, streak (Zustand + localStorage)
    day.ts               <- "today" in America/Toronto; resets at local midnight
    useSignals.ts        <- aggregates every app's useSignal() for the home page
  components/            <- shared UI (sticker card, masthead, strips, app page shell, Wila drawer)
  pages/
    Home.tsx             <- the Paper
    ComingSoon.tsx       <- shared page for placeholder apps
  index.css              <- design tokens (colors, fonts, radius, shadows) as a Tailwind v4 @theme
design/                  <- the mockup and reference images
public/art/              <- card artwork
```

Rules that keep this simple:

- An app never imports from another app. Shared things live in `src/core` or `src/components`.
- No hex colors in components. Tokens are defined once in `src/index.css` (`--color-mint`, `--color-maroon`...)
  and used as Tailwind classes (`bg-mint`, `text-maroon`) or via the per-app theme variables.
- Each app's theme in the registry is three token *names* (`bg`, `ink`, `accent`); the page shell and the
  card turn them into CSS variables (`--app-bg`, `--app-ink`, `--app-accent`). The card's corner label uses `ink`.
- The board is a 12-column grid on desktop (2 columns on phones). Each card declares `layout: { cols, rows }`;
  a row unit is 90px. Cards flow in registry order and pack densely, so a 3-col card next to a 6-col card
  just works.

## Add a new app (step by step)

Say you want a "Meditate" app.

1. **Create the folder** `src/apps/meditate/`.
2. **Add a card** `src/apps/meditate/Card.tsx`. It receives `{ app, signal, done }` and renders the inside of
   the sticker. For an image-led card copy `src/apps/workout/Card.tsx` (uses the shared `ArtCard`).
   Put artwork in `public/art/meditate.jpg`.
3. **Add a page (optional)** `src/apps/meditate/Page.tsx`. Wrap it in `AppShell` so it gets the themed
   background, back link and the "Mark done today" button:

   ```tsx
   import { AppShell } from '@/components/AppShell'
   import { Sheet } from '@/components/Sheet'
   import type { AppDefinition } from '@/core/types'

   export function MeditatePage({ app }: { app: AppDefinition }) {
     return (
       <AppShell app={app}>
         <Sheet>Ten minutes. Breathe.</Sheet>
       </AppShell>
     )
   }
   ```

   Skip this step for a placeholder: the shared Coming Soon page is used automatically.
4. **Register it** in `src/apps/registry.ts`:

   ```ts
   {
     id: 'meditate',
     title: 'Meditate',
     annotation: 'Sit for ten minutes',   // subtitle on the app page
     route: '/apps/meditate',
     status: 'prototype',                 // 'live' | 'prototype' | 'placeholder'
     theme: { bg: 'sky', ink: 'ink', accent: 'orange' },
     layout: { cols: 3, rows: 4 },        // width in 12ths of the board, height in 90px rows
     isRitual: true,                      // can be marked done, earns XP
     Card: MeditateCard,
     Page: MeditatePage,                  // omit for placeholders
     showLabel: true,                     // title in the card's top-right corner (default)
     chrome: 'card',                      // 'bare' draws the content straight on the board (see Journal)
     comingSoon: { blurb: '...', roadmap: ['...'] },  // only for placeholders
   }
   ```

That is it. The route, the card on the board, the filter pills, the ritual ring and the XP all pick it up
from the registry. Order in the registry = order on the board.

## Signals: showing "needs you" indicators

A signal is a tiny object an app exposes to the home page:

```ts
type Signal = { level: 'none' | 'info' | 'urgent'; count?: number; label?: string }
```

- `urgent` puts a pulsing dot and badge on the card and a maroon chip in the "Needs you today" strip.
- `info` shows a quiet badge (e.g. "7 new") and a paper chip in the strip.
- `none` shows nothing.

To add one, export a hook `useSignal(): Signal` from the app folder and set `useSignal` in the registry
entry. Look at `src/apps/schedule/useSignal.ts` (urgent when a meeting is within the hour) and
`src/apps/product/useSignal.ts` (unread count as info).

### Plugging in a real data source

Signals and pages never read mock data directly. They read from an **adapter** with a small interface, so
swapping to a real source is one file:

- Schedule: `src/apps/schedule/adapter.ts` defines `ScheduleSource { getEvents(now): CalendarEvent[] }`.
  Implement it against Google Calendar (or anything), then change the last line:
  `export const scheduleSource: ScheduleSource = googleCalendarSource`.
- Projects: `src/apps/projects/adapter.ts` defines `ProjectsSource { getProjects(); getItems() }`. Same idea
  for Linear, Notion or GitHub.

If your real source is async, make the hook fetch inside `useEffect` (or React Query later) and return
`{ level: 'none' }` until data arrives. The home page does not care where the signal comes from.

## Gamification rules

- Rituals (apps with `isRitual: true`) can be marked done inside the app. Each one is **+25 XP**.
- Level = 100 XP each. The masthead shows the ring (done / total rituals), level, XP bar and streak.
- Streak = consecutive days with at least one ritual done. It is computed from the last day that counted,
  so skipping a day shows 0 the next morning.
- Completing every ritual in a day awards a **+100 bonus** once, fires confetti and shows the "Paper
  complete" banner.
- Everything resets at **local midnight in America/Toronto** (`src/core/day.ts`). History stays in
  localStorage under `daily-paper:v1`.
- The Nonogram marks itself done when you solve it.

## Accessibility notes

Cards are real `<button>` elements with descriptive names; the artwork inside is decorative. Focus rings
are visible everywhere. `prefers-reduced-motion` turns off the tilt, lift, pulse and confetti. Body text sits
on paper-coloured pills or sheets (4.5:1 or better); the corner labels are 19px bold, which counts as large
text, so they clear 3:1 on every theme including orange and sky.
