import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Panel } from '@/components/layout/Panel'
import { Button } from '@/components/ui/Button'
import { DetailLayout } from '@/components/ui/DetailLayout'
import { Gallery } from '@/components/ui/Gallery'
import { OrnateTitle } from '@/components/ui/OrnateTitle'
import { Prose } from '@/components/ui/Prose'
import { filledSpecs, SpecList } from '@/components/ui/SpecList'
import { makingTimeLabel } from '@/lib/availability'
import { CATEGORIES, categoryHref } from '@/lib/categories'
import { getProject, getProjects } from '@/lib/data'
import { pageMetadata, projectJsonLd, projectSeo } from '@/lib/seo'
import { JsonLd } from '@/components/JsonLd'
import { ProjectGrid } from '@/components/ProjectGrid'
import type { Project } from '@/payload-types'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProject((await params).slug)
  return p ? pageMetadata({ ...projectSeo(p), path: `/realisations/${p.slug}`, image: p.cover, type: 'article' }) : {}
}

/** Même catégorie d'abord, puis les autres. */
async function related(p: Project) {
  const others = (await getProjects()).filter((x) => x.id !== p.id)
  return [...others.filter((x) => x.category === p.category), ...others.filter((x) => x.category !== p.category)].slice(0, 4)
}

export default async function Page({ params }: Props) {
  const p = await getProject((await params).slug)
  if (!p) notFound()
  const specs = filledSpecs([['Année', p.year], ['Époque', p.era], ['Matières', p.materials], ['Temps de travail', makingTimeLabel(p)]])
  const suggestions = await related(p)
  return (
    <>
      <Panel top page>
        <JsonLd data={projectJsonLd(p)} />
        <DetailLayout
          slug={p.slug}
          title={p.title}
          trail={[
            { href: '/realisations', label: 'Réalisations' },
            ...(p.category ? [{ href: categoryHref(p.category), label: CATEGORIES[p.category].label }] : []),
          ]}
          image={p.cover}
          lede={p.summary}
          action={<Button href="/commande">Proposer un projet similaire</Button>}
        >
          {specs.length > 0 && (
            <>
              <OrnateTitle small>Fiche technique</OrnateTitle>
              <SpecList rows={specs} />
            </>
          )}
          {p.description && (
            <>
              <OrnateTitle small>Notes d'atelier</OrnateTitle>
              <Prose data={p.description} />
            </>
          )}
        </DetailLayout>
      </Panel>
      {!!p.gallery?.length && (
        <Panel page>
          <OrnateTitle>Galerie</OrnateTitle>
          <Gallery items={p.gallery.map((g) => ({ image: g.image, alt: g.caption || p.title, caption: g.caption }))} />
        </Panel>
      )}
      {suggestions.length > 0 && (
        <Panel page>
          <OrnateTitle>Autres réalisations</OrnateTitle>
          <ProjectGrid projects={suggestions} level={3} />
        </Panel>
      )}
    </>
  )
}
