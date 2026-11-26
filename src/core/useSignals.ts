import { APPS } from '@/apps/registry'
import { NO_SIGNAL, type Signal } from './signals'

/**
 * Calls every app's useSignal in registry order. The registry is a static
 * list, so hook order is stable across renders (rules-of-hooks safe).
 */
export function useSignals(): Record<string, Signal> {
  const out: Record<string, Signal> = {}
  for (const app of APPS) {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    out[app.id] = app.useSignal ? app.useSignal() : NO_SIGNAL
  }
  return out
}
