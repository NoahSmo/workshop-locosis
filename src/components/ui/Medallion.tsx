import { MedallionDecor } from '@/components/ornaments'
import type { MediaRef } from '@/lib/media'
import { MediaImage } from './MediaImage'

/** Image ronde cerclée d'or, lys et iris au pied. Décorative : pas de texte alternatif. */
export function Medallion({ image, className = '', preload }: { image: MediaRef; className?: string; preload?: boolean }) {
  return (
    <div className={`medallion-frame ${className}`}>
      <MedallionDecor />
      <div className="medallion">
        <MediaImage image={image} size="large" alt="" sizes="(max-width:900px) 80vw, 480px" preload={preload} />
      </div>
    </div>
  )
}
