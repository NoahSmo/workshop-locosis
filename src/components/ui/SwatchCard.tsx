import Link from 'next/link'
import type { ReactNode } from 'react'
import type { MediaRef } from '@/lib/media'
import { MediaImage } from './MediaImage'

/** Échantillon de tissu cranté, surpiqué et épinglé : petite carte du carnet d'atelier. */
export function SwatchCard({ href, title, image, date }: { href: string; title: string; image: MediaRef; date?: string }) {
  return (
    <li>
      <Link href={href} className="mini">
        <span className="mini__swatch">
          <span className="mini__cut">
            <span className="mini__img"><MediaImage image={image} size="thumb" alt="" sizes="180px" /></span>
          </span>
          <svg className="mini__pin" viewBox="0 0 48 40" aria-hidden="true">
            <path d="M10 9L24 20M31 25.5L44 36" className="pin__edge" />
            <path d="M10 9L24 20M31 25.5L44 36" className="pin__shaft" />
            <circle cx="9" cy="8" r="5.5" className="pin__head" />
            <circle cx="7.4" cy="6.2" r="1.6" className="pin__shine" />
          </svg>
        </span>
        <span className="mini__title">{title}</span>
        {date && <span className="mini__date">{date}</span>}
      </Link>
    </li>
  )
}

/** Rangée de trois échantillons. */
export function SwatchList({ children }: { children: ReactNode }) {
  return <ul className="minis">{children}</ul>
}
