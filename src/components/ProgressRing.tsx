interface Props {
  done: number
  total: number
  size?: number
}

export function ProgressRing({ done, total, size = 72 }: Props) {
  const stroke = 8
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = total === 0 ? 0 : done / total
  return (
    <div
      className="relative shrink-0"
      role="img"
      aria-label={`${done} of ${total} rituals done today`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-maroon)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 600ms cubic-bezier(.2,.8,.2,1)' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-hand text-xl font-bold leading-none">
        {done}/{total}
      </span>
    </div>
  )
}
