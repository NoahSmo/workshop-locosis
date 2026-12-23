/**
 * Herbier art nouveau : lys, iris, pavot, chardon, glycine, ginkgo.
 * Chaque gerbe tient dans un viewBox 0 0 220 320, tige plantée vers (100, 320).
 * Couleurs pilotées par les classes CSS (.o-*), voir styles.css.
 */
import type { ReactNode } from 'react'

type T = { x: number; y: number; s?: number; r?: number }
const tf = ({ x, y, s = 1, r = 0 }: T) => `translate(${x} ${y}) rotate(${r}) scale(${s})`
const At = ({ children, ...p }: T & { children: ReactNode }) => <g transform={tf(p)}>{children}</g>
const n1 = (v: number) => Math.round(v * 10) / 10

/* ——— feuillages ——— */

const LEAF = 'M0 0C18 -30 16 -76 -6 -124C-26 -76 -20 -28 0 0Z'
const SWORD = 'M0 0C9 -50 9 -130 1 -210C-7 -130 -8 -50 0 0Z'

export function Leaf(p: T) {
  return (
    <At {...p}>
      <path d={LEAF} className="o-leaf" />
      <path d="M0 -4Q-2 -60 -4 -112" className="o-leafvein" />
    </At>
  )
}

/** Feuille d'iris en lame d'épée. */
function Sword(p: T) {
  return (
    <At {...p}>
      <path d={SWORD} className="o-leaf" />
      <path d="M0 -6Q2 -100 1 -196" className="o-leafvein" />
    </At>
  )
}

/** Feuille lobée (pavot) ou épineuse (chardon), symétrique, pointe vers le haut. */
function lobed(len: number, width: number, lobes: number, spiky = false) {
  const w = (t: number) => width * Math.pow(Math.sin(Math.PI * Math.min(t, 0.98)), 0.7)
  const side = (dir: 1 | -1) => {
    let d = ''
    for (let i = 1; i <= lobes; i++) {
      const tOut = (i - 0.45) / lobes
      const tIn = i / lobes
      const ox = n1(dir * w(tOut) * 1.25)
      const oy = n1(-len * tOut - len * 0.06)
      const ix = i === lobes ? 0 : n1(dir * w(tIn) * 0.5)
      const iy = n1(-len * tIn)
      d += spiky ? `L${ox} ${oy}L${ix} ${iy}` : `Q${ox} ${oy} ${ix} ${iy}`
    }
    return d
  }
  // Côté gauche en montant, puis côté droit retracé en descendant via un second sous-chemin miroir.
  return `M0 0${side(-1)}M0 0${side(1)}`
}

function Lobed({ spiky = false, ...p }: T & { spiky?: boolean }) {
  const d = lobed(110, 22, spiky ? 6 : 4, spiky)
  return (
    <At {...p}>
      <path d={`${d}`} className="o-leaf o-leaf--lobed" />
      <path d="M0 -4Q-1 -56 0 -104" className="o-leafvein" />
    </At>
  )
}

/** Feuille composée de glycine : rachis et folioles par paires. */
function Pinnate({ pairs = 4, ...p }: T & { pairs?: number }) {
  return (
    <At {...p}>
      <path d={`M0 0Q4 ${-pairs * 12} 0 ${-pairs * 24 - 10}`} className="o-stem o-stem--thin" />
      {Array.from({ length: pairs }, (_, i) => {
        const y = -14 - i * 24
        const s = 0.24 - i * 0.025
        return (
          <g key={i}>
            <Leaf x={1} y={y} r={-62} s={s} />
            <Leaf x={1} y={y} r={62} s={s} />
          </g>
        )
      })}
      <Leaf x={0} y={-pairs * 24 - 8} s={0.2} />
    </At>
  )
}

/* ——— fleurs ——— */

const PETAL = 'M0 -2C17 -10 24 -32 10 -52C6 -58 2 -60 4 -64C-2 -62 -6 -58 -10 -52C-24 -32 -17 -10 0 -2Z'
const SHADE = 'M0 -4C9 -12 12 -24 6 -34C2 -24 -4 -14 0 -4Z'
const BUD = 'M0 0C10 -10 11 -30 2 -52C-9 -30 -9 -10 0 0Z'

/** Lys étoilé vu de face. */
export function Bloom(p: T) {
  return (
    <At {...p}>
      {[30, 90, 150, 210, 270, 330].map((a) => (
        <g key={a} transform={`rotate(${a}) scale(0.9)`}>
          <path d={PETAL} className="o-petal o-petal--back" />
        </g>
      ))}
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={PETAL} className="o-petal" />
          <path d={SHADE} className="o-shade" />
          <path d="M0 -8Q3 -30 0 -50" className="o-vein" />
        </g>
      ))}
      {[-54, -30, -8, 14, 36, 58].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0Q4 -16 0 -34" className="o-stamen" />
          <ellipse cx="0" cy="-36" rx="2.4" ry="5" className="o-anther" />
        </g>
      ))}
      <circle r="5" className="o-heart" />
    </At>
  )
}

export function Bud(p: T) {
  return (
    <At {...p}>
      <path d="M0 0V18" className="o-stem" />
      <path d={BUD} className="o-petal" />
      <path d="M0 -4Q2 -22 0 -40" className="o-vein" />
    </At>
  )
}

/** Iris : trois étendards dressés, trois sépales retombants barbés d'or. */
function Iris(p: T) {
  return (
    <At {...p}>
      <path d="M-4 -8C-28 -20 -32 -50 -16 -68C-10 -50 -6 -30 -4 -8Z" className="o-iris" />
      <path d="M4 -8C28 -20 32 -50 16 -68C10 -50 6 -30 4 -8Z" className="o-iris" />
      <path d="M0 -6C-17 -26 -17 -56 0 -80C17 -56 17 -26 0 -6Z" className="o-iris" />
      <path d="M0 -14Q2 -46 0 -72M-8 -16Q-16 -40 -15 -60M8 -16Q16 -40 15 -60" className="o-vein o-vein--iris" />
      <path d="M-2 -6C-24 -14 -50 -4 -56 18C-58 31 -45 37 -37 27C-28 16 -18 4 -2 -6Z" className="o-iris o-iris--fall" />
      <path d="M2 -6C24 -14 50 -4 56 18C58 31 45 37 37 27C28 16 18 4 2 -6Z" className="o-iris o-iris--fall" />
      <path d="M0 -4C-15 6 -17 32 0 48C17 32 15 6 0 -4Z" className="o-iris o-iris--fall" />
      <path d="M-6 -4C-20 -2 -32 6 -40 20M6 -4C20 -2 32 6 40 20M0 2V34" className="o-beard" />
    </At>
  )
}

function IrisBud(p: T) {
  return (
    <At {...p}>
      <path d="M0 0C9 -16 9 -40 0 -62C-9 -40 -9 -16 0 0Z" className="o-iris" />
      <path d="M0 -4Q3 -30 0 -54" className="o-vein o-vein--iris" />
      <path d="M0 6C-12 -4 -14 -22 -6 -34C-4 -18 -2 -6 0 6ZM0 6C10 -2 12 -16 8 -26C4 -14 2 -4 0 6Z" className="o-leaf" />
    </At>
  )
}

/** Pavot en coupe : deux pétales arrière, capsule couronnée, pétale avant ondulé. */
function Poppy(p: T) {
  return (
    <At {...p}>
      <path d="M0 0C-36 -2 -56 -30 -44 -56C-34 -76 -10 -72 -2 -54Z" className="o-poppy o-poppy--back" />
      <path d="M0 0C36 -2 56 -30 44 -56C34 -76 10 -72 2 -54Z" className="o-poppy o-poppy--back" />
      <path d="M-2 -10Q-20 -30 -30 -54M2 -10Q20 -30 30 -54" className="o-vein o-vein--poppy" />
      {[-70, -46, -24, 0, 24, 46, 70].map((a) => (
        <g key={a} transform={`translate(0 -32) rotate(${a})`}>
          <path d="M0 0V-16" className="o-stamen" />
          <circle cy="-17" r="1.8" className="o-anther" />
        </g>
      ))}
      <ellipse cx="0" cy="-34" rx="9" ry="7.5" className="o-pod" />
      <path d="M-8 -36L8 -32M-8 -32L8 -36M0 -41.5V-27" className="o-podline" />
      <path d="M0 6C-32 4 -48 -16 -40 -34C-32 -30 -20 -24 -9 -26C-4 -22 4 -22 9 -26C20 -24 32 -30 40 -34C48 -16 32 4 0 6Z" className="o-poppy" />
      <path d="M0 2Q-2 -10 0 -20M-18 -2Q-24 -14 -30 -26M18 -2Q24 -14 30 -26" className="o-vein o-vein--poppy" />
    </At>
  )
}

/** Bouton de pavot penché, velu. */
function PoppyBud(p: T) {
  return (
    <At {...p}>
      <path d="M0 0C11 -4 13 -24 0 -36C-13 -24 -11 -4 0 0Z" className="o-pod" />
      <path d="M-6 -6l-4 2M6 -6l4 2M-8 -18l-4 1M8 -18l4 1M-5 -28l-3 -2M5 -28l3 -2" className="o-podline" />
      <path d="M0 -2Q2 -18 0 -32" className="o-podline" />
    </At>
  )
}

/** Chardon : capitule à écailles croisées, houppe de fils mauves. */
function Thistle(p: T) {
  return (
    <At {...p}>
      {Array.from({ length: 15 }, (_, i) => -63 + i * 9).map((a) => (
        <path key={a} transform={`rotate(${a} 0 -20)`} d={`M0 -20Q${a > 0 ? 3 : -3} -38 0 ${-50 - (Math.abs(a) < 30 ? 6 : 0)}`} className="o-tuft" />
      ))}
      <path d="M-17 -20C-26 -4 -15 12 0 14C15 12 26 -4 17 -20C8 -25 -8 -25 -17 -20Z" className="o-bract" />
      <path d="M-18 -12L-9 -2L0 -12L9 -2L18 -12M-16 -2L-8 8L0 -2L8 8L16 -2M-17 -20L-9 -12L0 -20L9 -12L17 -20" className="o-bractline" />
      <path d="M-20 -10l-8 -4M20 -10l8 -4M-18 2l-8 2M18 2l8 2M-10 12l-5 6M10 12l5 6" className="o-bractline" />
    </At>
  )
}

/** Grappe de glycine : fleurons de plus en plus petits et sombres vers la pointe. */
function Raceme({ len = 100, ...p }: T & { len?: number }) {
  const rows = Math.round(len / 9)
  return (
    <At {...p}>
      <path d={`M0 0Q3 ${len / 2} 0 ${len}`} className="o-stem o-stem--thin" />
      {Array.from({ length: rows }, (_, i) => {
        const t = i / rows
        const y = 6 + i * (len / rows)
        const spread = (1 - t) * 11 + 2
        const s = 1.15 - t * 0.6
        const tone = t < 0.35 ? 1 : t < 0.7 ? 2 : 3
        const xs = i % 2 ? [-spread, spread] : [-spread * 0.55, spread * 0.55, 0]
        return xs.map((x, k) => (
          <path
            key={`${i}-${k}`}
            d="M0 -3.4C3.4 -3.4 5.4 0 4.2 3C2.6 5.4 -2.6 5.4 -4.2 3C-5.4 0 -3.4 -3.4 0 -3.4Z"
            transform={`translate(${n1(x)} ${n1(y + (k === 2 ? 3 : 0))}) rotate(${x < 0 ? 24 : x > 0 ? -24 : 0}) scale(${n1(s)})`}
            className={`o-wist o-wist--${tone}`}
          />
        ))
      })}
    </At>
  )
}

/** Feuille de ginkgo en éventail, échancrée au sommet. */
function Ginkgo(p: T) {
  const veins = Array.from({ length: 9 }, (_, i) => (-48 + i * 12) * (Math.PI / 180))
  return (
    <At {...p}>
      <path d="M0 0V-24" className="o-stem o-stem--thin" />
      <path d="M0 -22C-10 -28 -32 -40 -36 -62C-22 -74 -10 -72 -2 -64L0 -57L2 -64C10 -72 22 -74 36 -62C32 -40 10 -28 0 -22Z" className="o-ginkgo" />
      <path d={veins.map((a) => `M0 -24L${n1(Math.sin(a) * 30)} ${n1(-24 - Math.cos(a) * 34)}`).join('')} className="o-ginkgovein" />
    </At>
  )
}

/* ——— gerbes ——— */

const SPRAYS = {
  lys: (
    <>
      <path d="M100 320C104 250 112 170 124 74M108 230C92 200 80 180 64 150M118 140C138 120 152 100 166 44M116 176C140 166 160 146 180 118" className="o-stem" />
      <Leaf x={100} y={318} r={-34} s={1.1} />
      <Leaf x={104} y={316} r={24} s={1} />
      <Leaf x={106} y={300} r={-66} s={0.8} />
      <Leaf x={110} y={290} r={56} s={0.72} />
      <Leaf x={116} y={176} r={-12} s={0.5} />
      <Bud x={166} y={46} r={18} s={0.95} />
      <Bud x={180} y={120} r={48} s={0.8} />
      <Bud x={64} y={152} r={-40} s={0.75} />
      <Bloom x={124} y={74} s={1.05} r={-8} />
      <Bloom x={66} y={200} s={0.82} r={-34} />
    </>
  ),
  iris: (
    <>
      <path d="M102 320C104 250 110 170 116 102M104 296C94 252 80 220 64 192M106 262C124 244 156 238 168 206" className="o-stem" />
      <Sword x={96} y={320} r={-30} s={0.78} />
      <Sword x={110} y={320} r={36} s={0.52} />
      <Sword x={100} y={320} r={-12} s={1.2} />
      <Sword x={106} y={320} r={9} s={1.05} />
      <IrisBud x={168} y={206} r={22} s={0.85} />
      <Iris x={64} y={196} r={-22} s={0.72} />
      <Iris x={116} y={98} r={6} s={1} />
    </>
  ),
  pavot: (
    <>
      <path d="M100 320C94 262 122 210 108 158C98 120 116 100 124 88M102 300C122 262 150 236 154 180M104 282C78 254 58 222 64 176C68 150 86 146 88 164" className="o-stem" />
      <Lobed x={100} y={318} r={-44} s={0.95} />
      <Lobed x={104} y={318} r={32} s={0.85} />
      <Lobed x={110} y={226} r={52} s={0.55} />
      <Lobed x={106} y={250} r={-58} s={0.5} />
      <PoppyBud x={88} y={166} r={168} s={0.95} />
      <Poppy x={154} y={182} r={14} s={0.72} />
      <Poppy x={124} y={90} r={-6} s={1.05} />
    </>
  ),
  chardon: (
    <>
      <path d="M100 320C102 250 104 180 110 112M103 244C122 214 142 194 156 156M102 274C84 244 70 222 60 196M106 200C94 180 88 160 86 140" className="o-stem" />
      <Lobed spiky x={100} y={318} r={-46} s={0.9} />
      <Lobed spiky x={104} y={318} r={40} s={0.85} />
      <Lobed spiky x={104} y={226} r={-56} s={0.5} />
      <Lobed spiky x={106} y={176} r={48} s={0.45} />
      <Thistle x={86} y={142} r={-14} s={0.5} />
      <Thistle x={60} y={198} r={-26} s={0.72} />
      <Thistle x={156} y={158} r={22} s={0.85} />
      <Thistle x={110} y={112} r={2} s={1.2} />
    </>
  ),
  glycine: (
    <>
      <path d="M96 320C86 270 114 236 100 192C88 154 94 96 130 64C160 38 196 42 212 64M100 192C72 170 42 162 18 174M126 70C118 50 100 40 82 44" className="o-stem" />
      <path d="M84 44c-10 2-14 12-8 18 5 5 12 1 9-4" className="o-line" />
      <path d="M212 64c6 10 2 20-6 20-6 0-8-8-2-10" className="o-line" />
      <Pinnate x={98} y={300} r={-40} s={0.9} />
      <Pinnate x={102} y={250} r={34} s={0.75} pairs={3} />
      <Pinnate x={176} y={44} r={30} s={0.6} pairs={3} />
      <Raceme x={30} y={170} r={6} len={92} />
      <Raceme x={66} y={164} r={-4} len={70} />
      <Raceme x={112} y={86} r={4} len={104} />
      <Raceme x={152} y={50} r={-2} len={128} />
      <Raceme x={194} y={50} r={-6} len={86} />
    </>
  ),
  ginkgo: (
    <>
      <path d="M100 320C96 262 116 214 108 170S120 90 150 54M106 236C128 220 150 214 172 186M108 170C86 152 70 132 62 104" className="o-stem" />
      <Ginkgo x={150} y={56} r={20} s={1.05} />
      <Ginkgo x={134} y={84} r={-40} s={0.9} />
      <Ginkgo x={128} y={110} r={50} s={0.85} />
      <Ginkgo x={62} y={106} r={-24} s={0.95} />
      <Ginkgo x={78} y={140} r={-70} s={0.8} />
      <Ginkgo x={172} y={188} r={44} s={0.95} />
      <Ginkgo x={146} y={210} r={-6} s={0.75} />
      <Ginkgo x={104} y={268} r={-50} s={0.9} />
      <Ginkgo x={102} y={292} r={46} s={0.8} />
      <circle cx="116" cy="146" r="5" className="o-seed" />
      <circle cx="124" cy="152" r="4" className="o-seed" />
      <circle cx="96" cy="218" r="4.5" className="o-seed" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type SprayKind = keyof typeof SPRAYS
export const SPRAY_KINDS = Object.keys(SPRAYS) as SprayKind[]

/** Contenu d'une gerbe, à placer dans un SVG existant (viewBox local 0 0 220 320). */
export function SprayArt({ kind, ...p }: Partial<T> & { kind: SprayKind }) {
  return <g transform={tf({ x: 0, y: 0, ...p })}>{SPRAYS[kind]}</g>
}

/** Gerbe autonome. `flip` la retourne en miroir pour les bords droits. */
export function Spray({ kind, className = '', flip = false }: { kind: SprayKind; className?: string; flip?: boolean }) {
  return (
    <svg className={`spray spray--${kind} ${flip ? 'spray--flip' : ''} ${className}`} viewBox="0 0 220 320" aria-hidden="true">
      {SPRAYS[kind]}
    </svg>
  )
}

/** Choisit une gerbe stable pour une chaîne (slug) : même pièce, même fleur. */
export function sprayFor(seed: string | null | undefined, offset = 0): SprayKind {
  let h = 0
  for (const c of seed ?? '') h = (h * 31 + c.charCodeAt(0)) >>> 0
  return SPRAY_KINDS[(h + offset) % SPRAY_KINDS.length]
}

export { Ginkgo, Iris, Poppy, Thistle }
