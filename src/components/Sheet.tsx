/** A paper sheet inside an app page: always ink-on-paper, so contrast is safe on any theme. */
export function Sheet({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-card bg-paper p-5 text-ink shadow-card sm:p-7 ${className}`}>{children}</div>
}
