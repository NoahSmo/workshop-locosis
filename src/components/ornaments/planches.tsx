/**
 * Illustrations d'époque : planches de Maurice Pillard Verneuil, 1896 (domaine public).
 * Provenance et numéros de planches : src/assets/planches/README.md.
 * La frise et le papier peint sont des motifs répétés, posés en fond par src/styles/ornaments.css.
 */
import type { ReactNode } from 'react'
import Image from 'next/image'
import etudePavot from '@/assets/planches/etude-pavot.webp'
import iris from '@/assets/planches/iris.webp'
import irisVitrail from '@/assets/planches/iris-vitrail.webp'

/** Iris entier détouré, à poser en marge. */
export function IrisSpray({ className = '' }: { className?: string }) {
  return <Image src={iris} alt="" sizes="240px" loading="eager" className={className} />
}

/** Image de remplacement quand il n'y a pas de photo : étude de pavot, sur son papier d'origine. */
export function Illustration({ sizes, preload }: { sizes: string; preload?: boolean }) {
  return <Image src={etudePavot} alt="" fill sizes={sizes} preload={preload} className="illus" />
}

/** Rangée d'iris sur toute la largeur, à poser juste au-dessus d'une surface --forest. */
export function Frieze() {
  return <div className="frieze" aria-hidden="true" />
}

/* Mêmes tracés que --shape-rim et --shape-window (tokens.css), qui servent de masques. */
const RIM = 'M200 495C146 495 108 484 62 495C22 503 2 478 11 442C22 400 34 372 28 322C22 276 4 246 4 188C4 78 88 4 200 4S396 78 396 188C396 246 378 276 372 322C366 372 378 400 389 442C398 478 378 503 338 495C292 484 254 495 200 495Z'
const WINDOW = 'M200 470C152 470 112 460 72 468C44 474 32 462 38 438C48 398 60 372 54 320C48 272 30 244 30 190C30 94 104 30 200 30S370 94 370 190C370 244 352 272 346 320C340 372 352 398 362 438C368 462 356 474 328 468C288 460 248 470 200 470Z'

/** Baie : l'image dans une fenêtre galbée, bordée d'un bandeau de papier peint. Le cadre commun à toutes les photos. */
export function Bay({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`bay ${className}`}>
      <div className="bay__view">{children}</div>
      <svg className="bay__edge" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
        <path d={RIM} className="bay__rim" />
        <path d={WINDOW} className="bay__lead" />
        <path d={WINDOW} className="bay__band" />
      </svg>
    </div>
  )
}

/** Vitrail aux iris, deux vantaux en miroir. */
export function StainedGlass() {
  return (
    <div className="vitrail" aria-hidden="true">
      <div className="vitrail__glass">
        <Image src={irisVitrail} alt="" fill sizes="(max-width:900px) 80vw, 420px" />
      </div>
      <svg className="bay__edge" viewBox="0 0 400 500" preserveAspectRatio="none">
        <path d={RIM} className="vitrail__lead" />
        <path d={RIM} className="vitrail__fillet" />
      </svg>
    </div>
  )
}
