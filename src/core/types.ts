import type { ComponentType } from 'react'
import type { Signal } from './signals'

/** Color tokens (names only; the hex lives in src/index.css). */
export type ColorToken =
  | 'mint' | 'ink' | 'paper' | 'maroon' | 'cobalt' | 'lime'
  | 'sky' | 'orange' | 'cream' | 'butter' | 'plum' | 'forest' | 'white'

export interface AppTheme {
  bg: ColorToken
  ink: ColorToken
  accent: ColorToken
}

export type AppStatus = 'live' | 'prototype' | 'placeholder'

/** Where the card sits on the 12-column board (desktop) and how tall it is (row units of 90px). */
export interface CardLayout {
  cols: 3 | 4 | 5 | 6 | 7 | 8 | 9 | 12
  rows: 3 | 4 | 5 | 6
  /** Phones use a 2-column grid. Default: 2 when cols >= 6, otherwise 1. */
  mobileCols?: 1 | 2
}

export interface ComingSoonInfo {
  /** One or two sentences on what this app will do. */
  blurb: string
  /** Short roadmap, shown as a checklist. */
  roadmap: string[]
  /** Optional reference links. */
  references?: { label: string; href: string }[]
}

export interface AppDefinition {
  id: string
  title: string
  /** One-line subtitle, shown on the app page under the title. */
  annotation: string
  route: string
  status: AppStatus
  theme: AppTheme
  layout: CardLayout
  /** Show the title in the card's top-right corner (default true). */
  showLabel?: boolean
  /** 'card' (default) is a sticker with background + shadow; 'bare' renders the content straight on the board. */
  chrome?: 'card' | 'bare'
  /** Rituals can be marked "done today" and earn XP. */
  isRitual: boolean
  /** Optional hook exposing an urgency signal to the home page. */
  useSignal?: () => Signal
  /** Card preview rendered on the board. */
  Card: ComponentType<CardProps>
  /** Full page. Omit for placeholders (they use the shared Coming Soon page). */
  Page?: ComponentType<{ app: AppDefinition }>
  /** Used by the shared Coming Soon page for placeholders. */
  comingSoon?: ComingSoonInfo
  /** 'board' (default) renders a sticker card; 'header' renders a masthead button. */
  placement?: 'board' | 'header'
}

export interface CardProps {
  app: AppDefinition
  signal: Signal
  done: boolean
}
