/**
 * Ornements art nouveau dessinés en SVG : lys, volutes, médaillons, emblèmes.
 * Couleurs pilotées par les classes CSS (.o-*), voir src/styles/ornaments.css.
 * Sur un fond sombre, poser .on-dark sur la surface : les jetons --orn-* s'adaptent.
 */
import { Bloom, Bud, Leaf, SprayArt } from './flowers'

export { Spray, sprayFor, SPRAY_KINDS, type SprayKind } from './flowers'

/**
 * Angle du cadre, viewBox 0 0 120 120 à l'échelle 1:1 : l'origine est le coin du filet intérieur.
 * Le filet s'interrompt (masque CSS, --notch = 22px) et l'encoche concave le raccorde ;
 * palmette d'acanthe sur la diagonale, vrilles parallèles aux filets, losange dans la marge.
 */
function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  return (
    <svg className={`corner corner--${pos}`} viewBox="0 0 120 120" aria-hidden="true">
      <g transform="translate(0.5 0.5)">
        <path d="M22 0A22 22 0 0 1 0 22" className="o-rule" />
        <path d="M7 1.5l5.5 5.5-5.5 5.5-5.5-5.5z" className="o-dot" />
        <path d="M24 13C40 7 60 7 76 11c8 2 9.5 9.5 3.5 11-4.6 1.1-6.6-3.6-2.8-5.4" className="o-line o-thin" />
        <path d="M13 24C7 40 7 60 11 76c2 8 9.5 9.5 11 3.5 1.1-4.6-3.6-6.6-5.4-2.8" className="o-line o-thin" />
        <g transform="translate(10 10)">
          <path d="M16 16C27 12 41 14 52 22 40 27 27 25 16 16Z" className="o-gild" />
          <path d="M16 16C12 27 14 41 22 52 27 40 25 27 16 16Z" className="o-gild" />
          <path d="M16 16C31 19 44 32 48 48 32 44 19 31 16 16Z" className="o-gild" />
          <path d="M17 17L45 45" className="o-line o-thin" />
          <circle cx="16" cy="16" r="2.6" className="o-dot" />
        </g>
      </g>
    </svg>
  )
}

/** Angles ornés de la feuille de page (un seul cadre pour tout le contenu). */
export function SheetCorners() {
  return (
    <>
      <Corner pos="tl" />
      <Corner pos="tr" />
      <Corner pos="bl" />
      <Corner pos="br" />
    </>
  )
}

/** Filet ornemental à nœuds, sous les titres. */
export function Flourish({ className = '' }: { className?: string }) {
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 360 24" aria-hidden="true">
      <path d="M14 12h128M218 12h128" className="o-line" />
      <path d="M142 12c10 0 12-8 20-8s7 9 0 9-8-6-2-6M218 12c-10 0-12 8-20 8s-7-9 0-9 8 6 2 6" className="o-line" />
      <path d="M180 3l9 9-9 9-9-9z" className="o-gild" />
      <circle cx="180" cy="12" r="2.4" className="o-dot" />
      <circle cx="8" cy="12" r="5" className="o-line" />
      <circle cx="352" cy="12" r="5" className="o-line" />
      <circle cx="8" cy="12" r="1.6" className="o-dot" />
      <circle cx="352" cy="12" r="1.6" className="o-dot" />
    </svg>
  )
}

/** Illustration de remplacement : mannequin de couture drapé, entouré de lys. */
export function Illustration({ className = '' }: { className?: string }) {
  return (
    <svg className={`illus ${className}`} viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="500" className="o-bg" />
      <path d="M0 500C60 380 40 260 120 160S330 60 400 0V500Z" className="o-wash" />
      <g transform="translate(200 120)">
        <path d="M-16 0h32v18c0 10 40 14 52 34-8 34-18 64-14 98 3 22 14 40 14 62H-62c0-22 11-40 14-62 4-34-6-64-14-98 12-20 52-24 52-34z" className="o-form" />
        <path d="M-58 60c40 30 90 28 120-6M-50 120c30 30 80 40 110 20" className="o-drape" />
        <path d="M-56 52C-90 140 -70 220 -40 300c20-30 30-60 24-110-4-40-24-80-40-138z" className="o-cloth" />
        <path d="M0 212v80M-40 296h80" className="o-stand" />
        <circle cx="0" cy="-4" r="7" className="o-stand" />
      </g>
      <g transform="translate(-30 250) scale(1.1)">
        <path d="M100 320C104 250 112 170 124 74M118 140C138 120 152 100 162 50" className="o-stem" />
        <Leaf x={100} y={318} r={-20} />
        <Leaf x={104} y={316} r={26} s={0.85} />
        <Bud x={162} y={52} r={18} s={0.9} />
        <Bloom x={124} y={74} s={0.9} />
      </g>
      <g transform="translate(430 230) scale(-1.05 1.05)">
        <path d="M100 320C104 250 112 170 124 74M108 230C92 200 80 180 70 150" className="o-stem" />
        <Leaf x={100} y={318} r={-24} />
        <Leaf x={106} y={300} r={40} s={0.7} />
        <Bud x={70} y={150} r={-40} s={0.8} />
        <Bloom x={124} y={74} s={0.8} r={10} />
      </g>
    </svg>
  )
}

/** Médaillon cerclé : coup de fouet doré sur l'arc haut-gauche, lys et iris au pied. viewBox 0 0 500 500. */
export function MedallionDecor() {
  return (
    <svg className="medallion-decor" viewBox="0 0 500 500" aria-hidden="true">
      <circle cx="250" cy="250" r="244" className="o-line" />
      <circle cx="250" cy="250" r="254" className="o-line o-thin" />
      <path d="M262 -14A266 266 0 0 0 -14 262c-2 30 18 48 36 40 14-7 10-28-4-26-8 1-10 10-4 13" className="o-line whip" pathLength={1} />
      <path d="M262 -14c20-14 44-14 60-2-18 12-42 12-60 2z" className="o-gild" />
      <circle cx="262" cy="-14" r="3.4" className="o-dot" />
      <path d="M440 330C470 260 470 160 430 90M455 230c18-10 30-24 36-44" className="o-stem" />
      <Leaf x={470} y={300} r={-6} s={0.8} />
      <Bud x={430} y={92} r={-24} s={0.8} />
      <Bud x={490} y={186} r={30} s={0.6} />
      <SprayArt kind="lys" x={330} y={300} s={1.05} />
      <SprayArt kind="iris" x={-70} y={318} s={0.74} />
    </svg>
  )
}

const DROP = 'M200 430C90 430 10 350 10 240 10 130 90 60 200 40c70-14 130-14 190-34-20 60-24 110-10 170 20 90 2 160-40 200-40 36-90 54-140 54z'

/** Grande goutte verte d'où pousse un bouquet d'iris, pour la section savoir-faire. viewBox 0 0 400 440. */
export function Teardrop() {
  return (
    <svg className="teardrop" viewBox="0 0 400 440" aria-hidden="true">
      <clipPath id="teardrop-clip"><path d={DROP} /></clipPath>
      <path d={DROP} className="o-bg" />
      {/* Les tiges passent sous le bord : la goutte les recoupe, le filet est tracé par-dessus. */}
      <g clipPath="url(#teardrop-clip)" className="on-dark">
        <SprayArt kind="iris" x={80} y={80} s={1.15} />
      </g>
      <path d={DROP} className="o-line" />
      <path d="M254 434Q228 440 200 440C84 440 0 356 0 240 0 122 84 50 198 30c72-12 128-14 196-30" className="o-line o-thin" />
      <circle cx="254" cy="434" r="3" className="o-dot" />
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
