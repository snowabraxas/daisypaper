import type { CardProps } from '@/core/types'
import { CardLabel } from '@/components/CardLabel'
import { projectsSource } from './adapter'

export function ProjectsCard({ signal }: CardProps) {
  const projects = projectsSource.getProjects()
  return (
    <div className="flex h-full flex-col p-4 sm:p-5">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl shadow-soft">
        <img src="/art/projects.jpg" alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {projects.map((p) => (
          <CardLabel key={p.id}>{p.name}</CardLabel>
        ))}
        {signal.label && <span className="ml-auto font-hand text-lg font-bold text-paper">{signal.label}</span>}
      </div>
    </div>
  )
}
