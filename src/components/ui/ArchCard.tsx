import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import { Bay } from '@/components/ornaments'
import type { MediaRef } from '@/lib/media'
import { MediaImage } from './MediaImage'

type Props = {
  href: string
  title: string
  image: MediaRef
  caption?: string
  /** Information d'état, en mauve (« Déjà loué »). */
  note?: string
  /** Rang dans la grille : décale l'apparition. */
  index?: number
  /** Niveau du titre : 2 juste sous le titre de page, 3 sous un titre de section. */
  level?: 2 | 3
}

/**
 * Carte « vitrine » sans boîte : une baie sur papier peint,
 * puis titre et légende posés sur le papier. Toute la carte est le lien.
 */
export function ArchCard({ href, title, image, caption, note, index = 0, level = 2 }: Props) {
  const Title = `h${level}` as const
  return (
    <Link href={href} className="arch-card" style={{ '--i': Math.min(index, 8) } as CSSProperties}>
      <Bay className="arch-card__img">
        <MediaImage image={image} sizes="(max-width:600px) 45vw, (max-width:1080px) 340px, 320px" />
      </Bay>
      <div className="arch-card__body">
        <Title className="arch-card__title">{title}</Title>
        {caption && <span className="arch-card__caption">{caption}</span>}
        {note && <span className="arch-card__note">{note}</span>}
      </div>
    </Link>
  )
}

/** Grille de cartes arquées : quatre colonnes, puis deux. */
export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="cards">{children}</div>
}
