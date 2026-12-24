import Image from 'next/image'
import { Illustration } from '@/components/ornaments'
import { mediaUrl, type MediaRef, type MediaSize } from '@/lib/media'

type Props = {
  image: MediaRef
  size?: MediaSize
  /** Largeur affichée, pour que le navigateur choisisse le bon fichier. */
  sizes: string
  /** Par défaut, le texte saisi dans l'admin. Chaîne vide si l'image est décorative. */
  alt?: string
  /** Image principale, visible dès l'arrivée sur la page. */
  preload?: boolean
}

/** Image de l'admin qui remplit son cadre ; planche botanique quand il n'y a pas de photo. */
export function MediaImage({ image, size = 'card', sizes, alt, preload }: Props) {
  const src = mediaUrl(image, size)
  if (!src) return <Illustration sizes={sizes} preload={preload} />
  return <Image src={src} alt={alt ?? (typeof image === 'object' && image ? image.alt : '')} fill sizes={sizes} preload={preload} />
}
