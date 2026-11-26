/**
 * Mock Superlearn feed. Phase 2 swaps this for the real feed
 * (https://snowabraxas.github.io/Superlearn/?view=feeds) behind the same shape.
 */
export type ItemKind = 'podcast' | 'newsletter' | 'article' | 'video'

export interface FeedItem {
  id: string
  day: string // 'Yesterday', 'Sun · Nov 22'...
  title: string
  source: string
  time: string
  summary: string
  kind: ItemKind
  minutes?: number
}

export const FEED: FeedItem[] = [
  {
    id: 'p1',
    day: 'Yesterday',
    title: 'How I AI: OpenClaw for executives — automate every 1% annoyance',
    source: "Lenny's Newsletter",
    time: '16:01',
    summary: "Your weekly listens from How I AI, part of the Lenny's Podcast Network.",
    kind: 'podcast',
    minutes: 42,
  },
  {
    id: 'p2',
    day: 'Yesterday',
    title: 'OpenClaw for executives: automate every 1% annoyance | Ankit Maheshwari (Innovaccer)',
    source: "Lenny's Newsletter",
    time: '13:04',
    summary: 'Watch now (31 mins) · Ankit Maheshwari (CTO, Innovaccer) walks through his executive automation stack.',
    kind: 'video',
    minutes: 31,
  },
  {
    id: 'p3',
    day: 'Sun · Nov 22',
    title: 'First Principles: what it takes to be a great product leader in the AI era | Sherif Mansour',
    source: "Lenny's Newsletter",
    time: '13:31',
    summary: 'Sherif Mansour on why PMs are the best-positioned role for the AI era, and how to earn it.',
    kind: 'newsletter',
  },
  {
    id: 'p4',
    day: 'Sun · Nov 22',
    title: 'The Persistent Agent: a pattern language for long-running assistants',
    source: 'Pragmatic Engineer',
    time: '10:59',
    summary: 'Three years in, the patterns that survived: memory, checkpoints, and graceful handoff.',
    kind: 'article',
  },
  {
    id: 'p5',
    day: 'Sun · Nov 22',
    title: 'Claude for Business: how a 4-person team builds a product in 30 days',
    source: 'Product Mind',
    time: '10:02',
    summary: 'A tiny team has 30 days to fill a market gap. What they shipped, and what they cut.',
    kind: 'article',
  },
  {
    id: 'p6',
    day: 'Sat · Nov 21',
    title: 'Community Wisdom: multiple agents, getting unstuck, and why PMs don’t share work early',
    source: "Lenny's Newsletter",
    time: '09:12',
    summary: 'Questions from the community on orchestrating agents, getting unblocked, and sharing rough drafts.',
    kind: 'newsletter',
  },
  {
    id: 'p7',
    day: 'Sat · Nov 21',
    title: 'Designing for trust: the onboarding patterns that actually convert',
    source: 'Growth Design',
    time: '08:40',
    summary: 'Eleven teardown lessons on first-run experiences, with the metrics behind each.',
    kind: 'article',
  },
]

export const THEMES = ['AI', 'PM craft', 'Leadership', 'Design'] as const
export type Theme = (typeof THEMES)[number]

export const KIND_ICON: Record<ItemKind, string> = {
  podcast: '🎙️',
  newsletter: '✉️',
  article: '📰',
  video: '▶️',
}
