/**
 * Squelettes de chargement (loading.tsx) : reprennent la mise en page réelle
 * (grilles, baies) pour éviter tout saut quand le contenu arrive.
 */
import type { CSSProperties, ReactNode } from 'react'
import { Flourish } from '@/components/ornaments'
import { Panel } from '@/components/layout/Panel'
import { CardGrid } from './ArchCard'

/** Pavé neutre ; --w règle la largeur, --h la hauteur. */
function Bone({ w, h, className = '' }: { w?: string; h?: string; className?: string }) {
  return <span className={`bone ${className}`} style={{ '--w': w, '--h': h } as CSSProperties} />
}

/** Lignes de texte, la dernière raccourcie. */
function Lines({ n = 3, last = '60%', center = false }: { n?: number; last?: string; center?: boolean }) {
  return (
    <span className={`skel-lines${center ? ' skel-lines--center' : ''}`}>
      {Array.from({ length: n }, (_, i) => <Bone key={i} w={i === n - 1 ? last : undefined} />)}
    </span>
  )
}

/** Feuille de page en attente : annoncée une fois aux lecteurs d'écran, contenu visuel masqué. */
function Sheet({ children }: { children: ReactNode }) {
  return (
    <Panel top page className="skel">
      <div role="status"><span className="sr-only">Chargement…</span></div>
      <div aria-hidden="true">{children}</div>
    </Panel>
  )
}

function Head({ intro = false }: { intro?: boolean }) {
  return (
    <header className="page__head">
      <Bone className="bone--h1" w="min(420px, 70%)" />
      <Flourish />
      {intro && <Lines n={2} last="45%" center />}
    </header>
  )
}

/** Liste de cartes arquées (catalogue, réalisations). */
export function CardsSkeleton({ count = 8 }: { count?: number }) {
  return (
    <Sheet>
      <Head />
      <CardGrid>
        {Array.from({ length: count }, (_, i) => (
          <div key={i} className="skel-card">
            <Bone className="bone--bay" />
            <span className="skel-card__body">
              <Bone className="bone--h3" w="70%" />
              <Bone w="45%" />
            </span>
          </div>
        ))}
      </CardGrid>
    </Sheet>
  )
}

/** Fiche détaillée : arche à gauche, titre et caractéristiques à droite. */
export function DetailSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <Sheet>
      <div className="crumbs"><Bone w="7rem" /><Bone w="9rem" /></div>
      <div className="detail">
        <div className="detail__visual"><Bone className="bone--bay" /></div>
        <div className="detail__text">
          <Bone className="bone--h1" w="80%" />
          <Flourish />
          <Lines n={3} />
          <div className="specs">
            {Array.from({ length: rows }, (_, i) => <div key={i}><Bone w="30%" /><Bone w="22%" /></div>)}
          </div>
          <Bone className="bone--btn" />
        </div>
      </div>
    </Sheet>
  )
}

/** Accueil : titre et baie du héros. */
export function HeroSkeleton() {
  return (
    <Panel top className="hero skel">
      <div role="status"><span className="sr-only">Chargement…</span></div>
      <div className="hero__grid" aria-hidden="true">
        <div className="hero__title">
          <Bone className="bone--h1" w="95%" />
          <Bone className="bone--h1" w="70%" />
          <Flourish />
        </div>
        <Bone className="bone--bay hero__visual" />
        <div className="hero__copy">
          <Lines n={3} last="50%" />
          <Bone className="bone--btn" />
        </div>
      </div>
    </Panel>
  )
}

/** Page « L'atelier » : texte à gauche, baie à droite. */
export function AboutSkeleton() {
  return (
    <Sheet>
      <div className="about">
        <div className="about__text">
          <Bone className="bone--h1" w="55%" />
          <Flourish />
          <Lines n={4} />
          <Lines n={3} last="40%" />
          <Bone className="bone--btn" />
        </div>
        <Bone className="bone--bay about__visual" />
      </div>
    </Sheet>
  )
}

/** Texte suivi (mentions légales). */
export function ProseSkeleton() {
  return (
    <Sheet>
      <Head />
      <div className="prose prose--narrow">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skel-section">
            <Bone className="bone--h2" w="40%" />
            <Lines n={3} last="70%" />
          </div>
        ))}
      </div>
    </Sheet>
  )
}

/** Formulaire de demande. */
export function FormSkeleton() {
  return (
    <Sheet>
      <div className="order">
        <div className="order__head"><Bone className="bone--h1" w="80%" /><Flourish /><Lines n={3} /></div>
        <div className="form">
          <div className="form__section">
            <Bone className="bone--h2" w="40%" />
            <div className="row2">{[0, 1, 2, 3].map((i) => <Bone key={i} className="bone--input" />)}</div>
            <span className="skel-field"><Bone w="30%" /><Bone className="bone--input" /></span>
            <span className="skel-field"><Bone w="30%" /><Bone className="bone--input bone--area" /></span>
          </div>
        </div>
      </div>
    </Sheet>
  )
}
