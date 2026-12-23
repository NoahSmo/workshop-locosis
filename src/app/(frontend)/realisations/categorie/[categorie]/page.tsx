import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProjectListing } from '@/components/ProjectListing'
import { CATEGORIES, categoryHref, isCategory } from '@/lib/categories'
import { getProjects } from '@/lib/data'
import { pageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ categorie: string }> }

/** Réalisations de la catégorie ; vide si elle n'existe pas ou n'a encore rien à montrer. */
async function load({ params }: Props) {
  const { categorie } = await params
  if (!isCategory(categorie)) return null
  const projects = (await getProjects()).filter((p) => p.category === categorie)
  return projects.length ? { category: categorie, cover: projects[0].cover } : null
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await load(props)
  if (!c) return {}
  const { title, intro } = CATEGORIES[c.category]
  return pageMetadata({ title, description: `${intro} Devis gratuit.`, path: categoryHref(c.category), image: c.cover })
}

export default async function Page(props: Props) {
  const c = await load(props)
  if (!c) notFound()
  return <ProjectListing category={c.category} />
}
