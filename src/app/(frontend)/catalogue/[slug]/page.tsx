import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Panel } from '@/components/layout/Panel'
import { Button } from '@/components/ui/Button'
import { DetailLayout } from '@/components/ui/DetailLayout'
import { Gallery } from '@/components/ui/Gallery'
import { SpecList } from '@/components/ui/SpecList'
import { availability, makingTimeLabel, monthLabel } from '@/lib/availability'
import { getCostume, getCostumes } from '@/lib/data'
import { costumeJsonLd, costumeSeo, pageMetadata } from '@/lib/seo'
import { CostumeGrid } from '@/components/CostumeGrid'
import { JsonLd } from '@/components/JsonLd'
import { OrnateTitle } from '@/components/ui/OrnateTitle'

type Props = { params: Promise<{ slug: string }> }

const CONDITION = { excellent: 'Excellent', bon: 'Bon', use: 'Usé (patiné)' }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCostume((await params).slug)
  return c ? pageMetadata({ ...costumeSeo(c), path: `/catalogue/${c.slug}`, image: c.photos?.[0] }) : {}
}

export default async function Page({ params }: Props) {
  const c = await getCostume((await params).slug)
  if (!c) notFound()
  const a = availability(c.available, c.availableFrom)
  const [cover, ...others] = c.photos ?? []
  const suggestions = (await getCostumes()).filter((x) => x.id !== c.id).slice(0, 4)
  return (
    <>
      <Panel top page>
        <JsonLd data={costumeJsonLd(c)} />
        <DetailLayout
          slug={c.slug}
          title={c.name}
          trail={[{ href: '/catalogue', label: 'Location' }]}
          image={cover}
          imageAlt={c.name}
          lede={c.description}
          action={<Button href={`/commande?type=location&costume=${c.slug}`}>{a.free ? 'Demander la location' : 'Réserver pour plus tard'}</Button>}
        >
          <SpecList
            rows={[
              ['Époque', c.era],
              ['Taille', c.size],
              ['État', c.condition && CONDITION[c.condition]],
              ['Réalisé en', monthLabel(c.madeOn)],
              ['Temps de réalisation', makingTimeLabel(c)],
              ['Prix par jour', c.pricePerDay != null && `${c.pricePerDay} €`],
              ['Caution', c.deposit != null && `${c.deposit} €`],
              ['Disponibilité', a.label],
            ]}
          />
        </DetailLayout>
        {others.length > 0 && <Gallery items={others.map((image) => ({ image, alt: c.name }))} />}
      </Panel>
      {suggestions.length > 0 && (
        <Panel page>
          <OrnateTitle>Autres costumes à louer</OrnateTitle>
          <CostumeGrid costumes={suggestions} level={3} />
        </Panel>
      )}
    </>
  )
}
