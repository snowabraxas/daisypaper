import type { CardProps } from '@/core/types'
import { CardLabel } from '@/components/CardLabel'

export function ScheduleCard({ signal }: CardProps) {
  return (
    <div className="relative h-full">
      <img src="/art/schedule.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-top" loading="lazy" />
      {signal.label && (
        <div className="absolute bottom-3 left-3">
          <CardLabel>{signal.label}</CardLabel>
        </div>
      )}
    </div>
  )
}
