/**
 * Signals are tiny "urgency indicators" an app can expose to the home page.
 * The home never knows *why* something is urgent, only that it is.
 */
export type SignalLevel = 'none' | 'info' | 'urgent'

export interface Signal {
  level: SignalLevel
  /** Optional count shown as a badge (e.g. unread articles). */
  count?: number
  /** Short human label for the "Needs you today" strip. */
  label?: string
}

export const NO_SIGNAL: Signal = { level: 'none' }
