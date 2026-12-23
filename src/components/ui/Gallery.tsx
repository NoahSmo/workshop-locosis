import Image from 'next/image'
import { mediaUrl, type MediaRef } from '@/lib/media'

export type GalleryItem = { image: MediaRef; alt: string; caption?: string | null }

/** Photos encadrées d'or, sur deux colonnes ; les images manquantes sont ignorées. */
export function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="gallery">
      {items.map((g, i) => {
        const src = mediaUrl(g.image, 'large')
        return src ? (
          <figure key={i}>
            <Image src={src} alt={g.alt} width={900} height={1125} sizes="(max-width:600px) 100vw, 50vw" />
            {g.caption && <figcaption>{g.caption}</figcaption>}
          </figure>
        ) : null
      })}
    </div>
  )
}
