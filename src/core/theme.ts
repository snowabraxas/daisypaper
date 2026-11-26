import type { CSSProperties } from 'react'
import type { AppTheme } from './types'

/** Turns a registry theme into CSS variables; no hex ever touches a component. */
export function themeVars(theme: AppTheme): CSSProperties {
  return {
    '--app-bg': `var(--color-${theme.bg})`,
    '--app-ink': `var(--color-${theme.ink})`,
    '--app-accent': `var(--color-${theme.accent})`,
  } as CSSProperties
}
