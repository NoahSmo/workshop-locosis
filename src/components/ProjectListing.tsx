import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { Panel } from '@/components/layout/Panel'
import { CATEGORIES, categoryHref, presentCategories, type Category } from '@/lib/categories'
import { getProjects } from '@/lib/data'
import { listJsonLd } from '@/lib/seo'
import { ProjectGrid } from './ProjectGrid'
import { EmptyState } from './ui/EmptyState'
import { FilterChips } from './ui/FilterChips'
import { PageHeader } from './ui/PageHeader'

/** Toutes les réalisations, ou celles d'une catégorie : même page, une adresse chacune. */
export async function ProjectListing({ category }: { category?: Category }) {
  const all = await getProjects()
  const projects = category ? all.filter((p) => p.category === category) : all
  const present = presentCategories(all)
  const title = category ? CATEGORIES[category].title : 'Réalisations'
  return (
    <Panel top page>
      <JsonLd data={listJsonLd(title, category ? categoryHref(category) : '/realisations', projects.map((p) => ({ name: p.title, href: `/realisations/${p.slug}` })))} />
      <PageHeader title={title}>{category ? CATEGORIES[category].intro : 'Costumes historiques, fantasy, de scène et cosplay, dessinés et cousus à l\'atelier.'}</PageHeader>
      {present.length > 1 && (
        <FilterChips
          label="Filtrer par catégorie"
          chips={[
            { href: '/realisations', label: 'Toutes', active: !category },
            ...present.map((c) => ({ href: categoryHref(c), label: CATEGORIES[c].label, active: category === c })),
          ]}
        />
      )}
      {projects.length ? (
        <ProjectGrid projects={projects} />
      ) : (
        <EmptyState>Aucune réalisation publiée pour le moment. <Link href="/commande">Proposer un projet</Link></EmptyState>
      )}
    </Panel>
  )
}
