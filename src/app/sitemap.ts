import type { MetadataRoute } from 'next'
import { categoryHref, presentCategories } from '@/lib/categories'
import { getCostumes, getProjects, getSettings } from '@/lib/data'
import { mediaUrl, type MediaRef } from '@/lib/media'
import { absoluteUrl } from '@/lib/site'

export const dynamic = 'force-dynamic'

const images = (refs: MediaRef[]) => refs.map((m) => mediaUrl(m, 'large')).filter((u) => u !== null).map((u) => absoluteUrl(u).replace(/&/g, '&amp;'))
const newest = (docs: { updatedAt: string }[]) => docs.map((d) => d.updatedAt).sort().at(-1)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, costumes, s] = await Promise.all([getProjects(), getCostumes(), getSettings()])
  return [
    { url: absoluteUrl('/'), lastModified: newest(projects) },
    { url: absoluteUrl('/realisations'), lastModified: newest(projects) },
    ...presentCategories(projects).map((c) => ({ url: absoluteUrl(categoryHref(c)), lastModified: newest(projects.filter((p) => p.category === c)) })),
    ...projects.map((p) => ({ url: absoluteUrl(`/realisations/${p.slug}`), lastModified: p.updatedAt, images: images([p.cover, ...(p.gallery ?? []).map((g) => g.image)]) })),
    ...(s.catalogueEnabled ? [{ url: absoluteUrl('/catalogue'), lastModified: newest(costumes) }] : []),
    ...costumes.map((c) => ({ url: absoluteUrl(`/catalogue/${c.slug}`), lastModified: c.updatedAt, images: images(c.photos ?? []) })),
    { url: absoluteUrl('/a-propos') },
    { url: absoluteUrl('/commande') },
    { url: absoluteUrl('/mentions-legales') },
  ]
}
