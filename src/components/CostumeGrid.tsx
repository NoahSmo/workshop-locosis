import { availability } from '@/lib/availability'
import type { CostumeItem } from '@/payload-types'
import { ArchCard, CardGrid } from './ui/ArchCard'

/** Costumes à louer en cartes arquées : catalogue et suggestions. */
export function CostumeGrid({ costumes, level }: { costumes: CostumeItem[]; level?: 2 | 3 }) {
  return (
    <CardGrid>
      {costumes.map((c, i) => {
        const a = availability(c.available, c.availableFrom)
        return (
          <ArchCard
            key={c.id}
            index={i}
            level={level}
            href={`/catalogue/${c.slug}`}
            title={c.name}
            image={c.photos?.[0]}
            caption={[c.size && `Taille ${c.size}`, c.pricePerDay && `${c.pricePerDay} € par jour`].filter(Boolean).join(', ')}
            note={a.free ? undefined : a.label}
          />
        )
      })}
    </CardGrid>
  )
}
