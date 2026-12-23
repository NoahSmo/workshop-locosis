import type { Metadata } from 'next'
import { Panel } from '@/components/layout/Panel'
import { CostumeGrid } from '@/components/CostumeGrid'
import { EmptyState } from '@/components/ui/EmptyState'
import { PageHeader } from '@/components/ui/PageHeader'
import Link from 'next/link'
import { getCostumes, getSettings } from '@/lib/data'
import { listJsonLd, pageMetadata } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return pageMetadata({ title: `Location de costumes${s.location ? `, ${s.location}` : ''}`, description: "Costumes cousus à l'atelier, à louer à la journée : tailles, prix, caution et disponibilité de chaque pièce.", path: '/catalogue' })
}

export default async function Page() {
  const costumes = await getCostumes()
  return (
    <Panel top page>
      <JsonLd data={listJsonLd('Costumes à louer', '/catalogue', costumes.map((c) => ({ name: c.name, href: `/catalogue/${c.slug}` })))} />
      <PageHeader title="Costumes à louer">Des pièces cousues à l'atelier, à louer à la journée.</PageHeader>
      {costumes.length ? (
        <CostumeGrid costumes={costumes} />
      ) : (
        <EmptyState>Aucun costume à louer pour le moment. <Link href="/commande">Proposer un projet</Link></EmptyState>
      )}
    </Panel>
  )
}
