import type { ReactNode } from 'react'
import { Flourish, Spray, sprayFor } from '@/components/ornaments'
import type { MediaRef } from '@/lib/media'
import { Breadcrumbs, type Crumb } from './Breadcrumbs'
import { MediaImage } from './MediaImage'

type Props = {
  /** Choisit les fleurs : une même fiche garde toujours les siennes. */
  slug: string | null | undefined
  title: string
  trail: Crumb[]
  image: MediaRef
  imageAlt?: string
  lede?: string | null
  children: ReactNode
  /** Bouton d'action, en bas de la colonne de texte. */
  action: ReactNode
}

/** Fiche d'une pièce (réalisation ou costume à louer) : grande arche fleurie à gauche, texte à droite. */
export function DetailLayout({ slug, title, trail, image, imageAlt, lede, children, action }: Props) {
  return (
    <>
      <Breadcrumbs trail={trail} current={title} />
      <div className="detail">
        <div className="detail__visual">
          <Spray kind={sprayFor(slug)} className="detail__spray detail__spray--l" />
          <Spray kind={sprayFor(slug, 3)} className="detail__spray detail__spray--r" flip />
          <div className="detail__arch">
            <MediaImage image={image} size="large" alt={imageAlt} sizes="(max-width:900px) 90vw, 520px" preload />
          </div>
        </div>
        <div className="detail__text">
          <h1>{title}</h1>
          <Flourish />
          {lede && <p className="detail__lede">{lede}</p>}
          {children}
          <p className="detail__action">{action}</p>
        </div>
      </div>
    </>
  )
}
