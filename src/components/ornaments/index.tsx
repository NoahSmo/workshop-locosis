/**
 * Ornements : planches d'époque (planches.tsx), filets et petites icônes en SVG.
 * Couleurs des tracés pilotées par les classes CSS (.o-*), voir src/styles/ornaments.css.
 * Sur un fond sombre, poser .on-dark sur la surface : les jetons --orn-* s'adaptent.
 */
export { Bay, Frieze, Illustration, IrisSpray, StainedGlass } from './planches'

/** Deux filets en coup de fouet et une goutte, sous les titres. */
export function Flourish({ className = '' }: { className?: string }) {
  const whip = 'M1 15C34 17 58 4 82 4C99 4 104 16 95 18C89 19 87 12 92 11'
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 220 22" aria-hidden="true">
      <path d={whip} className="o-line" />
      <path d={whip} transform="matrix(-1 0 0 1 220 0)" className="o-line" />
      <path d="M110 2c5 7 6 11 0 17c-6-6-5-10 0-17z" className="o-dot" />
    </svg>
  )
}

/* Coupon du nuancier, pivot en (0, 0), bord haut cranté (ciseaux cranteurs). */
const SWATCH = 'M-12 3V-58l3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4V3a3 3 0 0 1-3 3H-9a3 3 0 0 1-3-3z'

/* Règles communes aux emblèmes : contour brun unique, dessin centré dans la grille de 96 avec 8 de marge,
   objets vus légèrement du dessus, laiton pour les petites pièces. */
const EMBLEMS = {
  // Bobine et aiguille enfilée.
  bobine: (
    <>
      <path d="M16 74v6c0 4 10 7 22 7s22-3 22-7v-6z" className="e-wood" />
      <ellipse cx="38" cy="74" rx="22" ry="7" className="e-wood" />
      <path d="M23 24c2 16 2 32 0 48 4 4 26 4 30 0-2-16-2-32 0-48z" className="e-thread" />
      <path d="M24 33c6 4 22 4 28 0M24.5 41c6 4 21 4 27 0M24.5 49c6 4 21 4 27 0M24.5 57c6 4 21 4 27 0M24 65c6 4 22 4 28 0" className="e-wind" />
      <path d="M16 16v6c0 4 10 7 22 7s22-3 22-7v-6z" className="e-wood" />
      <ellipse cx="38" cy="16" rx="22" ry="7" className="e-wood e-wood--top" />
      <ellipse cx="38" cy="16" rx="6" ry="2" className="e-hole" />
      <path d="M69 87L79.4 12.5a2.6 2.6 0 0 1 5.1.7z" className="e-needle" />
      <path d="M51.5 57c11 6 21-2 16-10-4-6-12-1-9 5 5 9 20-10 23.3-34.5 6 5 8 13 4 21" className="e-strand" />
    </>
  ),
  // Mètre ruban enroulé, dont l'extrémité se déroule.
  mesure: (
    <g transform="translate(-3 4)">
      <path d="M40 46a28 14 0 0 0 28-14v26a28 14 0 0 1-28 14z" className="e-tape e-tape--shade" />
      <path d="M12 32a28 14 0 0 0 28 14c13 0 18-5 28-5 9 0 12 5 22 4v26c-10 1-13-4-22-4-10 0-15 5-28 5a28 14 0 0 1-28-14z" className="e-tape" />
      <path d="M13.4 36.4v6M16.7 39.8v6M20.7 42.1v6M25.0 43.8v11M29.5 45.0v6M34.1 45.7v6M38.9 46.0v6M43.5 45.9v11M48.2 45.3v6M52.7 44.2v6M57.2 42.9v6M61.7 41.7v11M66.4 41.0v6M71.0 41.2v6M75.5 42.3v6M79.9 43.8v11" className="e-ticks" />
      <path d="M85 45.2q2.5.1 5-.2v26q-2.5.3-5 .2z" className="e-brass" />
      <ellipse cx="40" cy="32" rx="28" ry="14" className="e-tape e-tape--top" />
      <path d="M61 32c0 6-9 10.5-21 10.5S18.5 38 18.5 32 28 21.5 40 21.5 57 26 57 32s-7 7.5-16.5 7.5S25 36.5 25 32s6-7 15-7 13 3 13 7" className="e-coil" />
      <ellipse cx="40" cy="32" rx="8.5" ry="4" className="e-hole" />
    </g>
  ),
  // Nuancier en éventail : rayures, pois et fleurettes, réunis par un œillet de laiton.
  tissu: (
    <>
      <g transform="translate(48 82) rotate(-31)">
        <path d={SWATCH} className="e-fab e-fab--ochre" />
        <path d="M-6 -56V4M0 -56V4M6 -56V4" className="e-stripe" />
      </g>
      <g transform="translate(48 82) rotate(31)">
        <path d={SWATCH} className="e-fab e-fab--sage" />
        {[-52, -42, -32, -22].map((y) => [-6, 0, 6].map((x) => <circle key={`${x}${y}`} cx={x} cy={y + (x === 0 ? 5 : 0)} r="1.7" className="e-dot" />))}
      </g>
      <g transform="translate(48 82)">
        <path d={SWATCH} className="e-fab e-fab--mauve" />
        {[-46, -29].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            {[0, 90, 180, 270].map((a) => <path key={a} d="M0 0c-3.5-2.5-3-5.5 0-7.5 3 2 3.5 5 0 7.5z" transform={`rotate(${a})`} className="e-floret" />)}
            <circle r="1.7" className="e-heart" />
          </g>
        ))}
      </g>
      <circle cx="48" cy="79" r="5.5" className="e-brass" />
      <circle cx="48" cy="79" r="2" className="e-hole" />
    </>
  ),
}

export type EmblemName = keyof typeof EMBLEMS

export function Emblem({ name }: { name: EmblemName }) {
  return (
    <svg className="emblem" viewBox="0 0 96 96" aria-hidden="true">
      {EMBLEMS[name]}
    </svg>
  )
}

/** Étoile de broderie, à la fin des boutons principaux : quatre pétales au passé plat, quatre points lancés. */
export function StarIcon() {
  return (
    <svg className="icon icon--star" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0.5C14.2 5 14.2 8 12 12 9.8 8 9.8 5 12 .5zM23.5 12C19 14.2 16 14.2 12 12c4-2.2 7-2.2 11.5 0zM12 23.5C9.8 19 9.8 16 12 12c2.2 4 2.2 7 0 11.5zM.5 12C5 9.8 8 9.8 12 12c-4 2.2-7 2.2-11.5 0z" />
      <path d="M15.8 8.2l2.7-2.7M15.8 15.8l2.7 2.7M8.2 15.8l-2.7 2.7M8.2 8.2L5.5 5.5" className="icon__stroke" />
    </svg>
  )
}

/* Glyphes pleins sur une grille de 24, posés dans un anneau commun qui égalise leurs tailles. */
const SOCIALS = [
  {
    match: 'insta',
    glyph: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5.5" className="icon__stroke" />
        <circle cx="12" cy="12" r="4.2" className="icon__stroke" />
        <circle cx="17" cy="7" r="1.3" />
      </>
    ),
  },
  { match: 'face', glyph: <path d="M13.8 13.5h2.7l1-4h-3.7v-2c0-1 0-2 2-2h1.7V2.2C17.1 2.1 16 2 14.7 2 11.8 2 9.8 3.7 9.8 6.7v2.8h-3v4h3V22h4z" /> },
  { match: 'tiktok', glyph: <path d="M16 8.2v7.3a6.5 6.5 0 1 1-5-6.3v3.2a3.5 3.5 0 1 0 2 3.1V2h3a5 5 0 0 0 5 5v3a8 8 0 0 1-5-1.8z" /> },
  { match: 'youtube', glyph: <path fillRule="evenodd" d="M6 4.5h12a4.5 4.5 0 0 1 4.5 4.5v6a4.5 4.5 0 0 1-4.5 4.5H6A4.5 4.5 0 0 1 1.5 15V9A4.5 4.5 0 0 1 6 4.5zM9.8 8.3v7.4l6.4-3.7z" /> },
  { match: 'pinterest', glyph: <path d="M12.4 2C7.9 2 4.5 5 4.5 9c0 2.8 1.6 5 2.9 5 .6 0 .9-1.4.9-1.7 0-.4-1-1.2-1-2.9 0-3 2.2-5.2 5.1-5.2 2.7 0 4.4 1.6 4.4 4.2 0 2.2-1 5.7-3.3 5.7-1 0-1.8-.7-1.8-1.7 0-1.4 1-2.8 1-4.2 0-2.5-3.6-2-3.6 1 0 .7.1 1.3.4 1.9-.5 2.2-1.6 5.5-1.6 7.9 0 .8.1 1.9.2 2.7.1.3.2.3.4.1 1.9-2.6 1.9-3.3 2.7-6.6.5.9 1.7 1.4 2.7 1.4 4 0 5.7-3.9 5.7-7.5C19.5 4.8 16.2 2 12.4 2z" /> },
]

/** Icône de réseau social selon le libellé saisi dans l'admin ; le libellé lui-même si le réseau est inconnu. */
export function SocialIcon({ label }: { label: string }) {
  const social = SOCIALS.find(({ match }) => label.toLowerCase().includes(match))
  return social ? (
    <svg className="icon icon--social" viewBox="0 0 44 44" role="img" aria-label={label}>
      <circle cx="22" cy="22" r="21" className="icon__ring" />
      <g transform="translate(10.6 10.6) scale(0.95)">{social.glyph}</g>
    </svg>
  ) : (
    <span>{label}</span>
  )
}
