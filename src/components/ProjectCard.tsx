import Link from 'next/link'
import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { Media } from '@/payload-types'
import { mediaUrl } from '@/lib/data'
import { Illustration } from './ornaments'

/**
 * Carte « vitrine » sans boîte : une fenêtre en plein cintre cernée d'un filet d'or décalé,
 * puis titre et légende posés sur le papier. Toute la carte est le lien.
 */
export function ArchCard({ href, title, image, caption, note, index = 0, sizes = '(max-width:600px) 90vw, (max-width:1080px) 45vw, 320px' }: { href: string; title: string; image: number | Media | null | undefined; caption?: string | null; note?: string | null; index?: number; sizes?: string }) {
  const src = mediaUrl(image, 'card')
  return (
    <Link href={href} className="arch-card" style={{ '--i': Math.min(index, 8) } as CSSProperties}>
      <span className="arch-card__img">
        {src ? <Image src={src} alt={typeof image === 'object' && image ? image.alt : title} fill sizes={sizes} /> : <Illustration />}
      </span>
      <span className="arch-card__body">
        <h3>{title}</h3>
        {caption && <span className="arch-card__caption">{caption}</span>}
        {note && <span className="arch-card__note">{note}</span>}
      </span>
    </Link>
  )
}
