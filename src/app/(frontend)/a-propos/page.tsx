import type { Metadata } from 'next'
import { Panel } from '@/components/layout/Panel'
import { Flourish } from '@/components/ornaments'
import { Button } from '@/components/ui/Button'
import { Medallion } from '@/components/ui/Medallion'
import { Prose } from '@/components/ui/Prose'
import { getSettings } from '@/lib/data'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return pageMetadata({ title: `L'atelier de costumes${s.location ? `, ${s.location}` : ''}`, description: s.heroIntro || s.tagline || 'Costumes sur mesure, cousus à la main.', path: '/a-propos', image: s.aboutImage })
}

export default async function Page() {
  const s = await getSettings()
  return (
    <Panel top page>
      <div className="about">
        <div className="about__text">
          <h1>L'atelier</h1>
          <Flourish />
          <Prose data={s.aboutText}><p>{s.heroIntro || s.tagline}</p></Prose>
          <p><Button href="/commande">Proposer un projet</Button></p>
        </div>
        <Medallion image={s.aboutImage} className="about__visual" preload />
      </div>
    </Panel>
  )
}
