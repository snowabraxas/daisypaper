import type { AppDefinition } from '@/core/types'

import { ProductCard } from './product/Card'
import { ProductPage } from './product/Page'
import { useProductSignal } from './product/useSignal'
import { AiNewsCard } from './ai-news/Card'
import { AiNewsPage } from './ai-news/Page'
import { NonogramCard } from './nonogram/Card'
import { NonogramPage } from './nonogram/Page'
import { ScheduleCard } from './schedule/Card'
import { SchedulePage } from './schedule/Page'
import { useScheduleSignal } from './schedule/useSignal'
import { ProjectsCard } from './projects/Card'
import { ProjectsPage } from './projects/Page'
import { useProjectsSignal } from './projects/useSignal'
import { WorkoutCard } from './workout/Card'
import { CommsCard } from './comms/Card'
import { AstrologyCard } from './astrology/Card'
import { SyncCard } from './sync/Card'
import { JournalCard } from './journal/Card'
import { ReadingCard } from './reading/Card'
import { OpportunitiesCard } from './opportunities/Card'
import { WilaCard } from './wila/Card'

/**
 * THE registry. The home page renders from this list and nothing else.
 * Order here = order on the board. To add an app: one entry + one folder (see README).
 */
export const APPS: AppDefinition[] = [
  {
    id: 'product',
    title: 'Product',
    annotation: 'Read the latest on Product',
    route: '/apps/product',
    status: 'prototype',
    theme: { bg: 'paper', ink: 'ink', accent: 'cobalt' },
    layout: { cols: 8, rows: 4 },
    showLabel: false,
    isRitual: true,
    useSignal: useProductSignal,
    Card: ProductCard,
    Page: ProductPage,
  },
  {
    id: 'ai-news',
    title: 'AI News',
    annotation: 'Read the news',
    route: '/apps/ai-news',
    status: 'prototype',
    theme: { bg: 'white', ink: 'ink', accent: 'maroon' },
    layout: { cols: 4, rows: 4 },
    showLabel: false,
    isRitual: true,
    Card: AiNewsCard,
    Page: AiNewsPage,
  },
  {
    id: 'nonogram',
    title: 'Games',
    annotation: 'Play a game: today it is a nonogram',
    route: '/apps/nonogram',
    status: 'prototype',
    theme: { bg: 'lime', ink: 'ink', accent: 'maroon' },
    layout: { cols: 3, rows: 4 },
    isRitual: true,
    Card: NonogramCard,
    Page: NonogramPage,
  },
  {
    id: 'workout',
    title: 'Workout',
    annotation: 'Complete today\'s workout',
    route: '/apps/workout',
    status: 'placeholder',
    theme: { bg: 'plum', ink: 'ink', accent: 'butter' },
    layout: { cols: 3, rows: 4 },
    isRitual: true,
    Card: WorkoutCard,
    comingSoon: {
      blurb: "Today's workout, laid out like a sticker sheet: warm-up, main set, cool-down. Log sets with one tap and watch the consistency calendar fill up.",
      roadmap: ['Port the existing workout app and its plans', 'One-tap set logging and rest timer', 'Consistency calendar + XP for showing up', 'Wila suggests tomorrow based on recovery'],
      references: [{ label: 'Existing workout app (GitHub)', href: 'https://github.com/snowabraxas/workoutapp' }],
    },
  },
  {
    id: 'comms',
    title: 'Language',
    annotation: 'Perfect your comms',
    route: '/apps/comms',
    status: 'placeholder',
    theme: { bg: 'orange', ink: 'paper', accent: 'cream' },
    layout: { cols: 3, rows: 4 },
    isRitual: false,
    Card: CommsCard,
    comingSoon: {
      blurb: 'A daily five-minute drill for clearer speaking and writing, built on the CELPIP training material. Record, get feedback, keep a library of your best answers.',
      roadmap: ['Import CELPIP drills', 'Daily prompt with timer and recording', 'Feedback rubric and progress chart', 'Wila reviews a real email or message you are drafting'],
      references: [{ label: 'CELPIP training (GitHub)', href: 'https://github.com/snowabraxas/celpip-training' }],
    },
  },
  {
    id: 'schedule',
    title: 'Schedule',
    annotation: 'Your day at a glance',
    route: '/apps/schedule',
    status: 'prototype',
    theme: { bg: 'maroon', ink: 'paper', accent: 'butter' },
    layout: { cols: 3, rows: 4 },
    isRitual: false,
    useSignal: useScheduleSignal,
    Card: ScheduleCard,
    Page: SchedulePage,
  },
  {
    id: 'projects',
    title: 'Projects',
    annotation: 'Get up to speed with your Projects',
    route: '/apps/projects',
    status: 'prototype',
    theme: { bg: 'cobalt', ink: 'paper', accent: 'butter' },
    layout: { cols: 6, rows: 3 },
    isRitual: false,
    useSignal: useProjectsSignal,
    Card: ProjectsCard,
    Page: ProjectsPage,
  },
  {
    id: 'opportunities',
    title: 'Opportunities',
    annotation: 'Your job search, in one place',
    route: '/apps/opportunities',
    status: 'placeholder',
    theme: { bg: 'forest', ink: 'paper', accent: 'orange' },
    layout: { cols: 6, rows: 3 },
    isRitual: false,
    Card: OpportunitiesCard,
    comingSoon: {
      blurb: 'A job searcher that works for you: roles that match what you want, saved postings, application stages and the follow-ups you owe. Wila drafts the first version of every cover note.',
      roadmap: ['Define the search profile (roles, locations, must-haves)', 'Pull matching postings from job boards into one list', 'Pipeline board: saved, applied, interviewing, offer', 'Signal: "N new matches" and "follow-up due" on the Paper', 'Wila drafts cover notes and prep sheets'],
    },
  },
  {
    id: 'astrology',
    title: 'Astrology',
    annotation: 'Take a peek at today',
    route: '/apps/astrology',
    status: 'placeholder',
    theme: { bg: 'cream', ink: 'ink', accent: 'maroon' },
    layout: { cols: 3, rows: 4 },
    isRitual: true,
    Card: AstrologyCard,
    comingSoon: {
      blurb: 'Flip a tarot-style card every morning: a theme for the day, a short reading and one intention to set. Not a forecast, a lens.',
      roadmap: ['Deck of illustrated daily cards', 'Flip animation + "intention" note saved to the day', 'Weekly look-back of the cards you drew', 'Optional real transits via an astrology API'],
    },
  },
  {
    id: 'sync',
    title: 'Cycle Sync',
    annotation: 'Plan around your energy',
    route: '/apps/sync',
    status: 'placeholder',
    theme: { bg: 'sky', ink: 'cobalt', accent: 'orange' },
    layout: { cols: 5, rows: 4 },
    isRitual: false,
    Card: SyncCard,
    comingSoon: {
      blurb: 'Cycle syncing: which phase you are in, what to eat, how to train and how to plan the week around your energy.',
      roadmap: ['Log cycle start and length', 'Phase view with food, training and work suggestions', 'Feed the phase into Workout and Schedule as a signal'],
    },
  },
  {
    id: 'journal',
    title: 'Journal',
    annotation: 'Today\'s writing prompt',
    route: '/apps/journal',
    status: 'placeholder',
    theme: { bg: 'paper', ink: 'ink', accent: 'cobalt' },
    layout: { cols: 4, rows: 6, mobileCols: 2 },
    chrome: 'bare',
    showLabel: false,
    isRitual: true,
    Card: JournalCard,
    comingSoon: {
      blurb: 'A typewriter page with one prompt a day. Write a few lines, keep them forever, and let Wila pull a quote from your Pinterest board when you need a spark.',
      roadmap: ['Daily prompt rotation (already on the card)', 'Typewriter-style editor saved per day', 'Quotes from the "heretics" Pinterest board', 'Monthly re-read view'],
      references: [{ label: 'Pinterest inspiration board', href: 'https://ca.pinterest.com/snowxxr/1-heretics/' }],
    },
  },
  {
    id: 'reading',
    title: 'Library',
    annotation: 'Read a book',
    route: '/apps/reading',
    status: 'placeholder',
    theme: { bg: 'white', ink: 'ink', accent: 'orange' },
    layout: { cols: 8, rows: 3 },
    isRitual: true,
    Card: ReadingCard,
    comingSoon: {
      blurb: 'Your bookshelf: what you are reading now, a page goal for today, and a shelf that fills up as you finish books.',
      roadmap: ['Add books by title (cover lookup)', 'Daily page goal with progress ring', 'Illustrated spine for each finished book', 'Highlights synced from Kindle'],
    },
  },
  {
    id: 'wila',
    title: 'Chat with Wila',
    annotation: 'Wila',
    route: '/apps/wila',
    status: 'placeholder',
    theme: { bg: 'butter', ink: 'ink', accent: 'ink' },
    layout: { cols: 3, rows: 3 },
    isRitual: false,
    Card: WilaCard,
    placement: 'header',
  },
]

export const boardApps = APPS.filter((a) => (a.placement ?? 'board') === 'board')
export const headerApps = APPS.filter((a) => a.placement === 'header')
export const ritualApps = boardApps.filter((a) => a.isRitual)
export const findApp = (id: string) => APPS.find((a) => a.id === id)
