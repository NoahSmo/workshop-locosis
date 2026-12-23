import { render } from '@testing-library/react'
import { createElement } from 'react'
import { describe, expect, it, vi } from 'vitest'
import type { CostumeItem, Project, SiteSetting } from '@/payload-types'

// seo.ts lit les réglages en base ; ces tests n'en ont pas besoin.
vi.mock('@/lib/data', () => ({ getSettings: async () => ({ brandName: 'Atelier' }) }))
const { clip, costumeJsonLd, pageMetadata, projectSeo, siteJsonLd } = await import('@/lib/seo')
const { JsonLd } = await import('@/components/JsonLd')

const project = (p: Partial<Project>) => ({ title: 'Robe de bal', slug: 'robe', category: 'historique', ...p }) as Project

describe('référencement', () => {
  it('coupe les descriptions à la fin d’un mot', () => {
    expect(clip('court')).toBe('court')
    const long = clip('mot '.repeat(80))
    expect(long.length).toBeLessThanOrEqual(160)
    expect(long).toMatch(/mot…$/)
  })

  it('écrit titre, adresse canonique et image de partage', async () => {
    const m = await pageMetadata({ title: 'Robe', description: 'd', path: '/x' })
    expect(m.alternates?.canonical).toBe('/x')
    expect(m.openGraph).toMatchObject({ title: 'Robe — Atelier', url: '/x', images: ['/opengraph-image'] })
  })

  it('nomme le type de pièce, sans le répéter, et respecte le titre saisi', () => {
    expect(projectSeo(project({})).title).toBe('Robe de bal, costume historique')
    expect(projectSeo(project({ title: 'Costume de scène Le Songe', category: 'scene' })).title).toBe('Costume de scène Le Songe')
    expect(projectSeo(project({ metaTitle: 'Choisi' })).title).toBe('Choisi')
  })

  it("n'annonce ni prix ni adresse qui ne sont pas saisis", () => {
    expect(costumeJsonLd({ name: 'Cape', slug: 'cape' } as CostumeItem)).not.toHaveProperty('offers')
    const org = (location?: string) => siteJsonLd({ brandName: 'Atelier', location } as SiteSetting)['@graph'][0]
    expect(org()).toMatchObject({ '@type': 'Organization' })
    expect(org('Lyon')).toMatchObject({ '@type': 'LocalBusiness', address: { addressLocality: 'Lyon' } })
  })

  it('ne laisse pas un texte fermer la balise script', () => {
    const { container } = render(createElement(JsonLd, { data: { name: '</script><b>x' } }))
    const script = container.querySelector('script')!
    expect(script.innerHTML).not.toContain('</script')
    expect(JSON.parse(script.innerHTML).name).toBe('</script><b>x')
  })
})
