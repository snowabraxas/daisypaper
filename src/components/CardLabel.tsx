/** Paper "label" pill used inside cards so text is always legible on any theme. */
export function CardLabel({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill bg-paper px-3 py-1 text-sm font-semibold text-ink shadow-soft ${className}`}
    >
      {children}
    </span>
  )
}
