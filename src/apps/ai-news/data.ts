export interface Story {
  id: string
  kicker: string
  headline: string
  dek: string
  source: string
  tone: 'ink' | 'maroon' | 'cobalt' | 'orange'
}

/** Mock front page. Phase 2: feed from Superlearn's AI News view. */
export const LEAD: Story = {
  id: 'lead',
  kicker: 'Mathematics',
  headline: 'AI just cracked the biggest maths problem of all time: what does it mean?',
  dek: 'A model-assisted proof lands in a top journal. Mathematicians are split on whether this is the start of something or a one-off.',
  source: 'The Conversation',
  tone: 'ink',
}

export const SECONDARY: Story[] = [
  {
    id: 's1',
    kicker: 'Markets',
    headline: 'Anthropic raises $13B in record-breaking stock market debut',
    dek: 'Investors pile in as the safety-focused lab goes public.',
    source: 'Nasdaq',
    tone: 'maroon',
  },
  {
    id: 's2',
    kicker: 'Analysis',
    headline: 'In China, the AI bubble has already burst',
    dek: 'A wave of consolidation leaves three labs standing.',
    source: 'Rest of World',
    tone: 'cobalt',
  },
]

export const BRIEFS: Story[] = [
  { id: 'b1', kicker: 'Agents', headline: 'Enterprise agents move from pilots to payroll', dek: '', source: 'The Information', tone: 'ink' },
  { id: 'b2', kicker: 'Policy', headline: 'EU publishes final guidance on model transparency', dek: '', source: 'Euractiv', tone: 'orange' },
  { id: 'b3', kicker: 'Research', headline: 'Small models, big context: a new memory benchmark', dek: '', source: 'arXiv digest', tone: 'cobalt' },
  { id: 'b4', kicker: 'Product', headline: 'Design tools quietly become agent tools', dek: '', source: 'Figma blog', tone: 'maroon' },
]
