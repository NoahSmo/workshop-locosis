import type { Project } from '@/payload-types'
import { ArchCard, CardGrid } from './ui/ArchCard'

/** Réalisations en cartes arquées : accueil et page Réalisations. */
export function ProjectGrid({ projects, level }: { projects: Project[]; level?: 2 | 3 }) {
  return (
    <CardGrid>
      {projects.map((p, i) => (
        <ArchCard key={p.id} index={i} level={level} href={`/realisations/${p.slug}`} title={p.title} image={p.cover} caption={[p.era, p.year].filter(Boolean).join(', ')} />
      ))}
    </CardGrid>
  )
}
