import { Panel } from '@/components/layout/Panel'
import { CapsLink } from '@/components/ui/Button'
import { PromiseTags } from '@/components/ui/PromiseTags'
import { SwatchCard, SwatchList } from '@/components/ui/SwatchCard'
import { monthLabel } from '@/lib/availability'
import type { Project } from '@/payload-types'

const PROMISES = [
  { icon: 'bobine', label: 'Cousu main', text: "Finitions faites à l'aiguille" },
  { icon: 'mesure', label: 'À vos mesures', text: 'Un patron tracé pour vous' },
  { icon: 'tissu', label: 'Tissus choisis', text: "Matières adaptées à l'usage" },
] as const

/** Engagements à gauche, dernières réalisations à droite. */
export function Workshop({ latest }: { latest: Project[] }) {
  return (
    <Panel className="split">
      <div>
        <h2>Le travail d’atelier</h2>
        <p>Chaque pièce est pensée pour la personne qui la portera, coupée et cousue à la main.</p>
        <PromiseTags tags={PROMISES} />
      </div>
      <div>
        <div className="split__head">
          <h2>Carnet d’atelier</h2>
          <CapsLink href="/realisations">Toutes les réalisations</CapsLink>
        </div>
        <p>Les dernières pièces sorties de l'atelier.</p>
        <SwatchList>
          {latest.map((p) => (
            <SwatchCard key={p.id} href={`/realisations/${p.slug}`} title={p.title} image={p.cover} date={monthLabel(p.createdAt) ?? undefined} />
          ))}
        </SwatchList>
      </div>
    </Panel>
  )
}
