/**
 * Ornements art nouveau dessinés en SVG : lys, volutes, médaillons, emblèmes.
 * Couleurs pilotées par les classes CSS (.o-*), voir styles.css.
 */
import type { ReactNode } from 'react'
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

/** Section de la feuille ; les sections successives sont séparées par une frise (CSS). */
export function Panel({ children, className = '', as: Tag = 'section' }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'article' }) {
  return <Tag className={`panel ${className}`}>{children}</Tag>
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

/** Petit motif central (sous les cartes). */
export function Sprig({ className = '' }: { className?: string }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 80 16" aria-hidden="true">
      <path d="M4 8h22M54 8h22M26 8c6 0 8-5 14-5s8 5 14 5c-6 0-8 5-14 5s-8-5-14-5z" className="o-line" />
      <circle cx="40" cy="8" r="2" className="o-dot" />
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

/** Grande goutte sauge avec bouquet d'iris, pour la section savoir-faire. viewBox 0 0 400 440. */
export function Teardrop() {
  return (
    <svg className="teardrop" viewBox="0 0 400 440" aria-hidden="true">
      <path d="M200 430C90 430 10 350 10 240 10 130 90 60 200 40c70-14 130-14 190-34-20 60-24 110-10 170 20 90 2 160-40 200-40 36-90 54-140 54z" className="o-bg" />
      <path d="M200 430C90 430 10 350 10 240 10 130 90 60 200 40c70-14 130-14 190-34-20 60-24 110-10 170 20 90 2 160-40 200-40 36-90 54-140 54z" className="o-line" />
      <path d="M200 440C84 440 0 356 0 240 0 122 84 50 198 30c72-12 128-14 196-30" className="o-line o-thin" />
      <SprayArt kind="iris" x={48} y={96} s={1.08} />
    </svg>
  )
}

/* Coupon du nuancier, pivot en (0, 0), bord haut cranté (ciseaux cranteurs). */
const SWATCH = 'M-10 4H10V-56l-2.5-4-2.5 4-2.5-4-2.5 4-2.5-4-2.5 4-2.5-4-2.5 4V4Z'

/* Emblèmes illustrés des engagements (accueil), en couleurs pleines, viewBox 0 0 96 96. */
const EMBLEMS = {
  // Bobine de bois ; le fil file en coup de fouet jusqu'au chas de l'aiguille.
  bobine: (
    <>
      <path d="M12 84c5-11 13-15 22-15-5 9-13 14-22 15z" className="e-leaf" />
      <path d="M12 84c4-7 10-11 16-12" className="e-vein" />
      <rect x="25" y="26" width="26" height="40" className="e-thread" />
      <path d="M25 33q13-3 26 0M25 40q13-3 26 0M25 47q13-3 26 0M25 54q13-3 26 0M25 61q13-3 26 0" className="e-wind" />
      <rect x="19" y="19" width="38" height="8" rx="2.5" className="e-wood" />
      <rect x="19" y="65" width="38" height="8" rx="2.5" className="e-wood" />
      <path d="M24 23h28M24 69h28" className="e-grain" />
      <path d="M64 88L84.3 11.5a1.8 1.8 0 0 1 3.4 1z" className="e-needle" />
      <ellipse cx="84.1" cy="18.7" rx="0.75" ry="2.8" transform="rotate(16 84.1 18.7)" className="e-eye" />
      <path d="M51 42c13-4 21 10 11 16-7 4-12-4-6-8 8-6 22-16 28-31.3 5 4 8 11 5 18" className="e-strand" />
    </>
  ),
  // Mètre ruban qui se déroule en volute depuis son boîtier.
  mesure: (
    <>
      <path d="M44 56C60 47 52 24 68 17c14-6 27 9 19 21-6 9-20 7-18-3" className="e-tape-edge" />
      <path d="M44 56C60 47 52 24 68 17c14-6 27 9 19 21-6 9-20 7-18-3" className="e-tape-band" />
      <path d="M44 56C60 47 52 24 68 17c14-6 27 9 19 21-6 9-20 7-18-3" className="e-tape-ticks" />
      <circle cx="69" cy="35" r="3.6" className="e-bead" />
      <circle cx="30" cy="66" r="20" className="e-case" />
      <circle cx="30" cy="66" r="14" className="e-caseline" />
      <path d="M30 54.5c2.5 4 2.5 7 0 11.5-2.5-4.5-2.5-7.5 0-11.5zM18.5 66c4-2.5 7-2.5 11.5 0-4.5 2.5-7.5 2.5-11.5 0zM41.5 66c-4 2.5-7 2.5-11.5 0 4.5-2.5 7.5-2.5 11.5 0zM30 77.5c-2.5-4-2.5-7 0-11.5 2.5 4.5 2.5 7.5 0 11.5z" className="e-petal" />
      <circle cx="30" cy="66" r="3" className="e-bead" />
    </>
  ),
  // Nuancier en éventail : rayure, semis de pois, fleurettes, réunis par un rivet.
  tissu: (
    <>
      <g transform="translate(24 80) rotate(4)">
        <path d={SWATCH} className="e-fab e-fab--ochre" />
        <path d="M-5 -54V2M0 -54V2M5 -54V2" className="e-pattern e-pattern--ochre" />
      </g>
      <g transform="translate(24 80) rotate(29)">
        <path d={SWATCH} className="e-fab e-fab--sage" />
        {[-48, -38, -28, -18, -8].map((y) => [-5, 0, 5].map((x) => <circle key={`${x}${y}`} cx={x} cy={y + (x === 0 ? 5 : 0)} r="1.3" className="e-dot e-dot--sage" />))}
      </g>
      <g transform="translate(24 80) rotate(54)">
        <path d={SWATCH} className="e-fab e-fab--mauve" />
        {[-44, -26, -8].map((y) => (
          <g key={y} transform={`translate(0 ${y})`}>
            <path d="M0-5c2 2 2 3 0 5-2-2-2-3 0-5zM0 5c-2-2-2-3 0-5 2 2 2 3 0 5zM-5 0c2-2 3-2 5 0-2 2-3 2-5 0zM5 0c-2 2-3 2-5 0 2-2 3-2 5 0z" className="e-floret" />
            <circle r="1.1" className="e-bead" />
          </g>
        ))}
        <path d="M-7 1V-52M7 1V-52" className="e-stitch" />
      </g>
      <circle cx="24" cy="80" r="5.5" className="e-bead" />
      <circle cx="24" cy="80" r="1.8" className="e-rivet" />
    </>
  ),
}

export function Emblem({ name }: { name: keyof typeof EMBLEMS }) {
  return (
    <svg className="emblem" viewBox="0 0 96 96" aria-hidden="true">
      {EMBLEMS[name]}
    </svg>
  )
}

/** Icône de réseau social selon le libellé saisi dans l'admin. */
export function SocialIcon({ label }: { label: string }) {
  const k = label.toLowerCase()
  const d = k.includes('insta')
    ? <><rect x="8" y="8" width="32" height="32" rx="10" /><circle cx="24" cy="24" r="7" /><circle cx="33" cy="15" r="1.6" className="o-icon-dot" /></>
    : k.includes('face')
      ? <path d="M27 41V25.5h5.2l.8-6H27v-3.6c0-1.8.6-3 3.1-3H34V7.6A40 40 0 0 0 29.4 7.3c-4.6 0-7.4 2.8-7.4 7.8v4.4h-5v6h5V41" />
      : k.includes('tiktok')
        ? <path d="M27 8v20.5a6.5 6.5 0 1 1-6.5-6.5M27 8c.8 5 4.5 8.6 9.5 9" />
        : k.includes('youtube')
          ? <><rect x="6" y="12" width="36" height="24" rx="8" /><path d="M21 19v10l8.5-5z" /></>
          : k.includes('pinterest')
            ? <><circle cx="24" cy="24" r="17" /><path d="M21.5 40.5L25 26.5M23.6 30c1 1.8 3 2.8 5.2 2.8 4.4 0 7.2-4 7.2-8.6C36 18.6 31.6 15 25.5 15 19 15 15 19.4 15 24.4c0 2.5.9 4.4 2.5 5.4" /></>
            : null
  return d ? (
    <svg className="icon icon--social" viewBox="0 0 48 48" role="img" aria-label={label}>
      <g className="o-icon">{d}</g>
    </svg>
  ) : (
    <span>{label}</span>
  )
}
