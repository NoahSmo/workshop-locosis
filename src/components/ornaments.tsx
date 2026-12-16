/**
 * Ornements art nouveau dessinés en SVG : lys, volutes, médaillons, icônes.
 * Couleurs pilotées par les classes CSS (.o-*), voir styles.css.
 */
import type { ReactNode } from 'react'
import { Bloom, Bud, Ginkgo, Leaf, SprayArt } from './flowers'

export { Spray, sprayFor, SPRAY_KINDS, type SprayKind } from './flowers'

export type CornerMotif = 'acanthe' | 'ginkgo' | 'volute'

const CORNERS: Record<CornerMotif, ReactNode> = {
  // Feuilles d'acanthe dorées et double volute.
  acanthe: (
    <>
      <path d="M4 92c30 2 46-20 36-36-9-14-30-8-26 6 3 10 16 9 16 1" className="o-line" />
      <path d="M92 4c2 30-20 46-36 36-14-9-8-30 6-26 10 3 9 16 1 16" className="o-line" />
      <path d="M40 40c26 2 40 20 38 46-18-8-34-24-38-46z" className="o-gild" />
      <path d="M40 40c-2 26 14 40 38 46" className="o-line o-thin" />
      <path d="M58 30c18-8 36-2 44 12-16 4-32 0-44-12zM30 58c-8 18-2 36 12 44 4-16 0-32-12-44z" className="o-gild" />
      <circle cx="40" cy="40" r="3" className="o-dot" />
    </>
  ),
  // Trois feuilles de ginkgo posées sur le filet.
  ginkgo: (
    <>
      <path d="M4 104c18-2 26 10 20 20-5 7-15 4-13-3" className="o-line" />
      <path d="M104 4c-2 18 10 26 20 20 7-5 4-15-3-13" className="o-line" />
      <Ginkgo x={27} y={53} r={135} s={0.5} />
      <Ginkgo x={11} y={82} r={112} s={0.36} />
      <Ginkgo x={57} y={29} r={158} s={0.36} />
      <circle cx="27" cy="53" r="2.6" className="o-dot" />
    </>
  ),
  // Coup de fouet enroulé et grappe de baies.
  volute: (
    <>
      <path d="M4 112C44 110 64 86 62 58c-1-18-18-26-28-17-8 8-2 20 7 17" className="o-line" />
      <path d="M112 4C110 36 94 54 70 60" className="o-line o-thin" />
      <path d="M62 58c12-14 30-16 42-10-10 12-26 16-42 10z" className="o-gild" />
      <path d="M58 62c-14 12-16 30-10 42 12-10 16-26 10-42z" className="o-gild" />
      <circle cx="74" cy="72" r="4.2" className="o-berry" />
      <circle cx="83" cy="66" r="3.2" className="o-berry" />
      <circle cx="68" cy="82" r="3.2" className="o-berry" />
      <circle cx="80" cy="78" r="2.4" className="o-berry" />
    </>
  ),
}

/** Ornement d'angle sur double filet. Les autres coins sont des miroirs CSS. */
function Corner({ pos, motif }: { pos: 'tl' | 'tr' | 'bl' | 'br'; motif: CornerMotif }) {
  return (
    <svg className={`corner corner--${pos}`} viewBox="0 0 140 140" aria-hidden="true">
      <path d="M4 136C4 70 22 24 136 4" className="o-line" />
      <path d="M12 136C12 78 30 36 136 12" className="o-line o-thin" />
      {CORNERS[motif]}
    </svg>
  )
}

/** Panneau encadré : double filet doré, angles ornés (acanthe, ginkgo ou volute). */
export function Panel({ children, className = '', as: Tag = 'section', corners = true, motif = 'acanthe' }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'article'; corners?: boolean; motif?: CornerMotif }) {
  return (
    <Tag className={`panel ${className}`}>
      {corners && (
        <>
          <Corner pos="tl" motif={motif} />
          <Corner pos="tr" motif={motif} />
          <Corner pos="bl" motif={motif} />
          <Corner pos="br" motif={motif} />
        </>
      )}
      {children}
    </Tag>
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

/** Liane de ginkgo le long du bord gauche du panneau d'accueil. viewBox 0 0 120 600. */
export function SideVine({ className = '' }: { className?: string }) {
  return (
    <svg className={`side-vine ${className}`} viewBox="0 0 120 600" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <path d="M30 600C20 480 50 380 34 260S40 80 60 20M36 420c20-20 40-30 58-60M30 300c-14-20-18-50-10-80" className="o-stem" />
      <Leaf x={30} y={598} r={20} s={0.9} />
      <Leaf x={34} y={560} r={-30} s={0.7} />
      <Ginkgo x={94} y={362} r={40} s={0.85} />
      <Ginkgo x={60} y={392} r={-20} s={0.6} />
      <Ginkgo x={20} y={222} r={-30} s={0.7} />
      <Ginkgo x={38} y={160} r={30} s={0.65} />
      <Ginkgo x={60} y={22} r={10} s={0.75} />
      <Ginkgo x={46} y={84} r={-36} s={0.55} />
      <circle cx="40" cy="300" r="4" className="o-seed" />
      <circle cx="47" cy="306" r="3.2" className="o-seed" />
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

/* Icônes au trait, grille 48×48, marge de 6, trait unique (.o-icon) ; .o-icon-dot = point plein. */
const ICONS: Record<string, ReactNode> = {
  // Crayon posé en diagonale, qui trace une ligne.
  croquis: (
    <>
      <g transform="rotate(-45 24 24)">
        <path d="M36 20H14l-6 4 6 4h22zM14 20v8M31 20v8M36 20h1.5a2.5 2.5 0 0 1 2.5 2.5v3a2.5 2.5 0 0 1-2.5 2.5H36" />
      </g>
      <path d="M12 39c4 2.5 7-1.5 11 0s7 2 12-1" />
    </>
  ),
  // Ciseaux de tailleur ouverts, anneaux en bas.
  ciseaux: (
    <>
      <circle cx="15" cy="36" r="5" />
      <circle cx="33" cy="36" r="5" />
      <path d="M18.5 32.4L32 6M29.5 32.4L16 6" />
      <circle cx="24" cy="21.6" r="1.2" className="o-icon-dot" />
    </>
  ),
  // Aiguille et fil, comme dans le monogramme.
  aiguille: (
    <>
      <path d="M8 40L33.4 12.6a2.6 2.6 0 0 1 3.8 3.6z" />
      <path d="M34.2 15l1.2-1.3" />
      <path d="M35.6 13.6c4.4 2.6 5.4 8.6 2.6 13.2-3 4.8-9.8 6.8-15 9.6-2.4 1.3-2.2 3.6.4 3.6" />
    </>
  ),
  // Cintre.
  cintre: (
    <>
      <path d="M20 12.5a4 4 0 1 1 6 3.4c-1.3.8-2 1.6-2 3.1v1.5" />
      <path d="M24 20.5L7.4 32.3A2 2 0 0 0 8.6 36h30.8a2 2 0 0 0 1.2-3.7z" />
    </>
  ),
  // Bobine de fil, brin libre.
  bobine: (
    <>
      <rect x="10" y="7" width="28" height="5" rx="2.5" />
      <rect x="10" y="36" width="28" height="5" rx="2.5" />
      <path d="M15 12v24M33 12v24M15 17l18 4M15 23l18 4M15 29l18 4" />
      <path d="M33 31c4 0 7 2.5 7.5 5" />
    </>
  ),
  // Mètre ruban déroulé.
  mesure: (
    <>
      <circle cx="19" cy="21" r="12" />
      <circle cx="19" cy="21" r="3.5" />
      <path d="M29.4 27H42v6H19M34 27v3M38 27v3" />
    </>
  ),
  // Pile de coupons pliés, piqûre sur chacun.
  tissu: (
    <>
      <rect x="13" y="10" width="22" height="9" rx="2.5" />
      <rect x="10" y="19" width="28" height="9.5" rx="2.5" />
      <rect x="7" y="28.5" width="34" height="10" rx="2.5" />
      <path d="M17 14.5h14M14 23.75h20M11 33.5h26" className="o-icon-stitch" />
    </>
  ),
}

export function Icon({ name, className = '' }: { name: keyof typeof ICONS | string; className?: string }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 48 48" aria-hidden="true">
      <g className="o-icon">{ICONS[name]}</g>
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
