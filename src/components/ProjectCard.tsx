import Link from 'next/link'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Media } from '@/payload-types'
import { mediaUrl } from '@/lib/data'
import { Illustration, Spray, SPRAY_KINDS } from './ornaments'

/**
 * Carte arquée « vitrine » : image en arche, une gerbe différente par carte (lys, iris, pavot…),
 * alternée à gauche et à droite, puis titre, légende, mention facultative et lien Découvrir.
 */
export function ArchCard({ href, title, image, caption, note, index = 0, sizes = '(max-width:600px) 90vw, (max-width:1080px) 45vw, 320px' }: { href: string; title: string; image: number | Media | null | undefined; caption?: string | null; note?: string | null; index?: number; sizes?: string }) {
  const src = mediaUrl(image, 'card')
  const side = index % 2 ? 'r' : 'l'
  return (
    <Link href={href} className="arch-card" style={{ '--i': Math.min(index, 8) } as CSSProperties}>
      <span className="arch-card__frame">
        <span className="arch-card__visual">
          <span className="arch-card__img">
            {src ? <Image src={src} alt={typeof image === 'object' && image ? image.alt : title} fill sizes={sizes} /> : <Illustration />}
          </span>
          <Spray kind={SPRAY_KINDS[index % SPRAY_KINDS.length]} flip={side === 'r'} className={`arch-card__spray arch-card__spray--${side}`} />
        </span>
        <span className="arch-card__body">
          <h3>{title}</h3>
          {caption && <span className="arch-card__caption">{caption}</span>}
          {note && <span className="arch-card__note">{note}</span>}
          <span className="arch-card__more">
            Découvrir
            <svg viewBox="0 0 24 12" aria-hidden="true"><path d="M1 6h20M16 1.5 21 6l-5 4.5" /></svg>
          </span>
        </span>
      </span>
    </Link>
  )
}
