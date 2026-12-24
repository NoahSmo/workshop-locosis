import type { Metadata } from 'next'
import { Panel } from '@/components/layout/Panel'
import { Bay, Flourish } from '@/components/ornaments'
import { Button } from '@/components/ui/Button'
import { MediaImage } from '@/components/ui/MediaImage'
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
          <h1>L’atelier</h1>
          <Flourish />
          <Prose data={s.aboutText}><p>{s.heroIntro || s.tagline}</p></Prose>
          <p><Button href="/commande">Proposer un projet</Button></p>
        </div>
        <Bay className="about__visual">
          <MediaImage image={s.aboutImage} size="large" alt="" sizes="(max-width:900px) 80vw, 460px" preload />
        </Bay>
      </div>
    </Panel>
  )
}
