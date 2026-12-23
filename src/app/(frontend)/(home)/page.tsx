import type { Metadata } from 'next'
import { Hero } from '@/components/home/Hero'
import { Process } from '@/components/home/Process'
import { Workshop } from '@/components/home/Workshop'
import { Panel } from '@/components/layout/Panel'
import { ProjectGrid } from '@/components/ProjectGrid'
import { EmptyState } from '@/components/ui/EmptyState'
import { presentCategories } from '@/lib/categories'
import { getProjects, getSettings } from '@/lib/data'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return pageMetadata({
    title: `${s.brandName} — Costumes sur mesure${s.location ? `, ${s.location}` : ''}`,
    absolute: true,
    description: `${s.tagline || 'Costumes sur mesure, cousus à la main.'} Pièces historiques, fantasy, de scène et cosplay, du croquis aux finitions. Devis gratuit.`,
    path: '/',
    image: s.heroImage,
  })
}

export default async function HomePage() {
  const [s, projects] = await Promise.all([getSettings(), getProjects()])
  const featured = projects.filter((p) => p.featured).slice(0, 4)
  const latest = [...projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 3)

  return (
    <>
      <Hero intro={s.heroIntro || s.tagline} image={s.heroImage} categories={presentCategories(projects)} />
      <Panel>
        <h2 className="sr-only">Réalisations à la une</h2>
        {featured.length ? <ProjectGrid projects={featured} level={3} /> : <EmptyState>Les premières pièces sont encore sur la table de coupe.</EmptyState>}
      </Panel>
      <Process />
      <Workshop latest={latest} />
    </>
  )
}
