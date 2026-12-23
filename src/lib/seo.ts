import type { Metadata } from 'next'
import type { CostumeItem, Project, SiteSetting } from '@/payload-types'
import { availability } from './availability'
import { CATEGORIES } from './categories'
import { getSettings } from './data'
import { mediaUrl, type MediaRef } from './media'
import { absoluteUrl, SITE_URL } from './site'

/** Coupe à la fin d'un mot : au-delà de 160 caractères environ, Google tronque. */
export const clip = (text: string, max = 160) => {
  const t = text.replace(/\s+/g, ' ').trim()
  return t.length <= max ? t : `${t.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[\s,;:.]+$/, '')}…`
}

type PageSeo = { title: string; description: string; path: string; image?: MediaRef; /** Titre complet, sans le nom de la marque ajouté. */ absolute?: boolean; type?: 'website' | 'article' }

/**
 * Métadonnées complètes d'une page : titre, description, adresse canonique, partage.
 * Next ne fusionne pas openGraph ni twitter avec ceux du layout, d'où leur réécriture ici.
 */
export async function pageMetadata({ title, description, path, image, absolute = false, type = 'website' }: PageSeo): Promise<Metadata> {
  const { brandName } = await getSettings()
  const desc = clip(description)
  const full = absolute ? title : `${title} — ${brandName}`
  const images = [mediaUrl(image, 'large') ?? '/opengraph-image']
  return {
    title: absolute ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: { type, locale: 'fr_FR', siteName: brandName, title: full, description: desc, url: path, images },
    twitter: { card: 'summary_large_image', title: full, description: desc, images },
  }
}

const sentence = (parts: (string | null | undefined | false)[]) => parts.filter(Boolean).join(', ')

export const projectSeo = (p: Project) => {
  const piece = p.category ? CATEGORIES[p.category].piece : 'costume sur mesure'
  return {
    // « Costume de scène Le Songe » dit déjà ce que c'est.
    title: p.metaTitle || (p.title.toLowerCase().includes(piece) ? p.title : `${p.title}, ${piece}`),
    description: p.metaDescription || p.summary || `${sentence([p.title, piece, p.era, p.materials && `en ${p.materials}`])}. Pièce dessinée et cousue à l'atelier.`,
  }
}

export const costumeSeo = (c: CostumeItem) => ({
  title: c.metaTitle || `${c.name}, costume à louer`,
  description:
    c.metaDescription ||
    [c.description, `${sentence([`Location : ${c.name}`, c.era, c.size && `taille ${c.size}`, c.pricePerDay != null && `${c.pricePerDay} € par jour`])}.`].filter(Boolean).join(' '),
})

/* ——— données structurées schema.org : seulement ce qui est saisi dans l'admin ——— */

const ATELIER = `${SITE_URL}/#atelier`
const compact = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== '' && !(Array.isArray(v) && !v.length)))
const image = (m: MediaRef) => {
  const url = mediaUrl(m, 'large')
  return url ? absoluteUrl(url) : undefined
}

/** L'atelier et le site, présents sur toutes les pages. */
export const siteJsonLd = (s: SiteSetting) => ({
  '@graph': [
    compact({
      // LocalBusiness exige une adresse : sans ville renseignée, simple organisation.
      '@type': s.location ? 'LocalBusiness' : 'Organization',
      '@id': ATELIER,
      name: s.brandName,
      legalName: s.legalName,
      description: s.heroIntro || s.tagline,
      url: SITE_URL,
      logo: absoluteUrl('/logo.png'),
      image: image(s.heroImage) ?? absoluteUrl('/opengraph-image'),
      email: s.contactEmail,
      telephone: s.contactPhone,
      address: s.location ? { '@type': 'PostalAddress', addressLocality: s.location, addressCountry: 'FR' } : undefined,
      sameAs: s.socials?.map((x) => x.url),
      knowsAbout: Object.values(CATEGORIES).slice(0, 4).map((c) => c.title),
    }),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#site`, url: SITE_URL, name: s.brandName, inLanguage: 'fr-FR', publisher: { '@id': ATELIER } },
  ],
})

export const breadcrumbJsonLd = (crumbs: { href?: string; label: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => compact({ '@type': 'ListItem', position: i + 1, name: c.label, item: c.href && absoluteUrl(c.href) })),
})

export const listJsonLd = (name: string, path: string, items: { href: string; name: string }[]) => ({
  '@type': 'CollectionPage',
  name,
  url: absoluteUrl(path),
  mainEntity: { '@type': 'ItemList', itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, url: absoluteUrl(x.href) })) },
})

export const projectJsonLd = (p: Project) =>
  compact({
    '@type': 'VisualArtwork',
    name: p.title,
    url: absoluteUrl(`/realisations/${p.slug}`),
    description: p.summary,
    artform: p.category ? CATEGORIES[p.category].piece : 'costume',
    artMedium: p.materials,
    dateCreated: p.year ? String(p.year) : undefined,
    image: [p.cover, ...(p.gallery ?? []).map((g) => g.image)].map(image).filter(Boolean),
    creator: { '@id': ATELIER },
  })

export const costumeJsonLd = (c: CostumeItem) =>
  compact({
    '@type': 'Product',
    name: c.name,
    url: absoluteUrl(`/catalogue/${c.slug}`),
    description: c.description,
    category: 'Costume à louer',
    size: c.size,
    image: (c.photos ?? []).map(image).filter(Boolean),
    offers:
      c.pricePerDay != null
        ? {
            '@type': 'Offer',
            url: absoluteUrl(`/catalogue/${c.slug}`),
            businessFunction: 'http://purl.org/goodrelations/v1#LeaseOut',
            priceSpecification: { '@type': 'UnitPriceSpecification', price: c.pricePerDay, priceCurrency: 'EUR', unitCode: 'DAY' },
            availability: `https://schema.org/${availability(c.available, c.availableFrom).free ? 'InStock' : 'OutOfStock'}`,
            seller: { '@id': ATELIER },
          }
        : undefined,
  })
