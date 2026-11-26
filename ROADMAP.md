# Roadmap

## Phase 1 — The Paper (this build) ✅

- Scrapbook home that renders from `src/apps/registry.ts`
- 13 apps registered: 5 prototypes (Product, AI News, Games/Nonogram, Schedule, Projects), 8 placeholders
  (Workout, Language, Opportunities, Cycle Sync, Astrology, Library, Journal, Wila chat drawer)
- Board layout v2 (2026-11-25): clean 12-column grid, corner labels instead of handwritten arrows,
  bare typewriter card, Opportunities (job searcher) added
- Signal system with mock adapters: Schedule (next meeting), Projects (items waiting), Product (unread)
- Gamification: rituals, XP, levels, streak, progress ring, DONE stickers, Paper-complete confetti + bonus
- Playable daily 5×5 Nonogram, logic-solvable, seeded by the Toronto day
- Shared-element card → page transitions, hover tilt, filter pills, reduced-motion support
- Everything persisted to localStorage; resets at local midnight

## Phase 2 — Real signals and real feeds

- **Schedule**: Google Calendar adapter (`ScheduleSource`), OAuth in the browser, "join" links on the card
- **Projects**: Linear / Notion / GitHub adapter (`ProjectsSource`), "waiting on you" from real assignments
- **Product**: read the Superlearn feed (`?view=feeds`) and keep read / parked / theme state in sync with it
- **AI News**: Superlearn's AI News view as the front page, with real thumbnails
- **Journal**: typewriter editor saved per day; quotes pulled from the Pinterest "heretics" board
- **Nonogram**: difficulty levels, 10×10 weekend puzzle, more games (Devil's Plan style) behind one "Play" card
- **Workout**: port the existing workout app behind the Workout card, set logging + consistency calendar
- **Opportunities**: job-board adapter (`OpportunitiesSource`), saved roles, pipeline stages, "N new matches" signal
- Nicer "today" issue: issue number from first-open date, weather line, sunrise/sunset

## Phase 3 — Persistence backend and Wila everywhere

- Backend (Supabase or similar) replacing localStorage: XP, streaks, journal entries, game history, feed state
- Sign-in so the Paper follows you across devices
- **Wila**: real chat connected to your personal agent; context from every app (schedule, projects, rituals)
- Wila nudges: proactive chips in "Needs you today" ("You haven't written in 3 days")
- Weekly recap page: streak, XP earned, cards drawn, books finished
