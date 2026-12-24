import Link from 'next/link'
import { Panel } from '@/components/layout/Panel'
import { Bay, Flourish } from '@/components/ornaments'
import { Button } from '@/components/ui/Button'
import { MediaImage } from '@/components/ui/MediaImage'
import { CATEGORIES, categoryHref, type Category } from '@/lib/categories'
import type { MediaRef } from '@/lib/media'

export function Hero({ intro, image, categories }: { intro?: string | null; image: MediaRef; categories: Category[] }) {
  return (
    <Panel top className="hero">
      <div className="hero__grid">
        <div className="hero__title">
          <h1>Costumes sur mesure, de l’esquisse au dernier point.</h1>
          <Flourish />
        </div>
        <Bay className="hero__visual">
          <MediaImage image={image} size="large" alt="" sizes="(max-width:900px) 80vw, 460px" preload />
        </Bay>
        <div className="hero__copy">
          <p>{intro}</p>
          <Button href="/commande" star>Proposer un projet</Button>
        </div>
      </div>
      {categories.length > 0 && (
        <nav className="hero__cats" aria-label="Catégories de réalisations">
          <span>Spécialités</span>
          {categories.map((c) => <Link key={c} href={categoryHref(c)}>{CATEGORIES[c].label}</Link>)}
        </nav>
      )}
    </Panel>
  )
}
