import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { InquiryForm } from '@/components/InquiryForm'
import { Panel } from '@/components/layout/Panel'
import { Bay, Emblem, Flourish, Frieze, IrisSpray, SocialIcon, StainedGlass } from '@/components/ornaments'
import { ArchCard, CardGrid } from '@/components/ui/ArchCard'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button, CapsLink } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Faq } from '@/components/ui/Faq'
import { SelectField, TextArea, TextField } from '@/components/ui/Field'
import { FilterChips } from '@/components/ui/FilterChips'
import { InlineEmailForm } from '@/components/ui/InlineEmailForm'
import { MediaImage } from '@/components/ui/MediaImage'
import { OrnateTitle } from '@/components/ui/OrnateTitle'
import { PageHeader } from '@/components/ui/PageHeader'
import { PromiseTags } from '@/components/ui/PromiseTags'
import { Prose } from '@/components/ui/Prose'
import { SpecList } from '@/components/ui/SpecList'
import { Steps } from '@/components/ui/Steps'
import { SwatchCard, SwatchList } from '@/components/ui/SwatchCard'

export const metadata: Metadata = { title: 'Design system', robots: { index: false } }

const COLORS = {
  Papiers: ['parchment', 'cream', 'ivory-shade', 'ivory-mid', 'ivory', 'paper', 'mist'],
  Verts: ['sage-light', 'sage', 'forest-mid', 'forest', 'forest-deep'],
  Ors: ['gold-light', 'ochre-light', 'ochre', 'gold', 'bronze'],
  Mauves: ['mauve-pale', 'mauve-light', 'mauve'],
  Encres: ['ink-soft', 'ink', 'steel-light', 'steel', 'error'],
}
const TITLES = ['title-lg', 'title-md', 'title-sm']
const TEXTS = ['text-lead', 'text-body', 'text-body-sm', 'text-lg', 'text-md', 'text-sm', 'text-caps']
const SHADOWS = ['lift-sm', 'lift']

function Specimen({ name, note, children }: { name: string; note?: string; children: ReactNode }) {
  return (
    <section className="ds__item">
      <h3>{name}</h3>
      {note && <p className="ds__note">{note}</p>}
      {children}
    </section>
  )
}

/** Vitrine des composants, avec les vrais composants du site. Visible en développement seulement. */
export default function Page() {
  if (process.env.NODE_ENV === 'production') notFound()
  return (
    <>
      <Panel top page>
        <PageHeader title="Design system">Les jetons viennent de src/styles/tokens.css, les composants de src/components.</PageHeader>
        <OrnateTitle>Jetons</OrnateTitle>
        {Object.entries(COLORS).map(([family, names]) => (
          <Specimen key={family} name={family}>
            <ul className="ds__colors">
              {names.map((n) => <li key={n}><span style={{ background: `var(--${n})` }} />--{n}</li>)}
            </ul>
          </Specimen>
        ))}
        <Specimen name="Titres">
          {TITLES.map((t) => <p key={t} style={{ font: `400 var(--${t}) / 1.2 var(--font-title)` }}>--{t}</p>)}
        </Specimen>
        <Specimen name="Textes">
          {TEXTS.map((t) => <p key={t} style={{ fontSize: `var(--${t})` }}>--{t}</p>)}
        </Specimen>
        <Specimen name="Ombres">
          <ul className="ds__shadows">{SHADOWS.map((x) => <li key={x} style={{ boxShadow: `var(--${x})` }}>--{x}</li>)}</ul>
        </Specimen>
      </Panel>

      <Panel page>
        <OrnateTitle>Actions et navigation</OrnateTitle>
        <Specimen name="Button" note="L'étoile (star) est réservée à l'action principale de l'accueil.">
          <div className="ds__row">
            <Button href="#" star>Proposer un projet</Button>
            <Button href="#">Proposer un projet</Button>
            <Button disabled>Envoi en cours</Button>
          </div>
        </Specimen>
        <Specimen name="CapsLink"><CapsLink href="#">Toutes les réalisations</CapsLink></Specimen>
        <Specimen name="FilterChips">
          <FilterChips label="Exemple de filtres" chips={[{ href: '#toutes', label: 'Toutes', active: true }, { href: '#historique', label: 'Historique', active: false }]} />
        </Specimen>
        <Specimen name="Breadcrumbs"><Breadcrumbs trail={[{ href: '#', label: 'Réalisations' }]} current="Robe de bal 1890" /></Specimen>
      </Panel>

      <Panel page>
        <OrnateTitle>Contenu</OrnateTitle>
        <Specimen name="ArchCard et CardGrid" note="Sans photo, une planche botanique prend la place de l'image.">
          <CardGrid>
            <ArchCard href="#" title="Robe de bal" image={null} caption="Belle Époque, 2025" level={3} />
            <ArchCard href="#" title="Pourpoint" image={null} caption="Taille M, 45 € par jour" note="Déjà loué" level={3} />
          </CardGrid>
        </Specimen>
        <Specimen name="SwatchCard et SwatchList">
          <SwatchList>{['Redingote', 'Cape de velours', 'Corset'].map((t) => <SwatchCard key={t} href="#" title={t} image={null} date="mars 2026" />)}</SwatchList>
        </Specimen>
        <Specimen name="PromiseTags">
          <PromiseTags tags={[{ icon: 'bobine', label: 'Cousu main', text: "Finitions faites à l'aiguille" }, { icon: 'mesure', label: 'À vos mesures', text: 'Un patron tracé pour vous' }, { icon: 'tissu', label: 'Tissus choisis', text: "Matières adaptées à l'usage" }]} />
        </Specimen>
        <Specimen name="Steps">
          <Steps steps={[{ title: 'Premier échange', text: 'Vous décrivez le costume.', note: 'Par le formulaire' }, { title: 'Croquis et devis', text: 'Je dessine la pièce.' }]} />
        </Specimen>
        <Specimen name="SpecList" note="Les lignes sans valeur disparaissent."><SpecList rows={[['Époque', 'Régence'], ['Matières', 'Laine, soie'], ['Année', null]]} /></Specimen>
        <Specimen name="Bay" note="Le cadre commun à toutes les photos."><div className="ds__bay"><Bay><MediaImage image={null} sizes="320px" /></Bay></div></Specimen>
        <Specimen name="Prose"><Prose><p>Un premier paragraphe de texte suivi.</p><p>Un second, avec son espacement.</p></Prose></Specimen>
        <Specimen name="Faq"><Faq items={[{ q: 'Le devis est-il payant ?', a: 'Non, il est gratuit et sans engagement.' }]} /></Specimen>
        <Specimen name="EmptyState"><EmptyState>Aucune réalisation publiée pour le moment.</EmptyState></Specimen>
      </Panel>

      <Panel page>
        <OrnateTitle>Formulaires</OrnateTitle>
        <Specimen name="TextField, SelectField, TextArea" note="Aide et erreur sont reliées au champ pour les lecteurs d'écran.">
          <div className="form">
            <TextField name="ds-name" label="Nom" hint="Prénom et nom" />
            <TextField name="ds-email" label="Email" defaultValue="adresse@" error="Adresse email invalide" />
            <SelectField name="ds-type" label="Type de demande" options={[{ value: 'a', label: 'Commande sur mesure' }]} />
            <TextArea name="ds-text" label="Description" optional />
          </div>
        </Specimen>
        <Specimen name="InquiryForm"><InquiryForm /></Specimen>
      </Panel>

      <Panel page>
        <OrnateTitle>Ornements</OrnateTitle>
        <Specimen name="Flourish"><Flourish /></Specimen>
        <Specimen name="Emblem"><div className="ds__row">{(['bobine', 'mesure', 'tissu'] as const).map((n) => <Emblem key={n} name={n} />)}</div></Specimen>
        <Specimen name="Frieze"><Frieze /></Specimen>
        <Specimen name="StainedGlass"><div className="ds__bay"><StainedGlass /></div></Specimen>
        <Specimen name="IrisSpray"><IrisSpray className="ds__spray" /></Specimen>
        <Specimen name="Surface sombre" note="Poser .on-dark sur la surface : les jetons --orn-* des ornements s'adaptent.">
          <div className="ds__dark on-dark">
            <Flourish />
            <div className="ds__row">{['Instagram', 'Facebook', 'TikTok', 'YouTube', 'Pinterest'].map((l) => <SocialIcon key={l} label={l} />)}</div>
            <InlineEmailForm id="ds-inline" action="/commande" submit="Proposer un projet" />
          </div>
        </Specimen>
      </Panel>
    </>
  )
}
