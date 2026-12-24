import type { Metadata } from 'next'
import { InquiryForm } from '@/components/InquiryForm'
import { Panel } from '@/components/layout/Panel'
import { Faq } from '@/components/ui/Faq'
import { OrnateTitle } from '@/components/ui/OrnateTitle'
import { Flourish } from '@/components/ornaments'
import { Steps } from '@/components/ui/Steps'
import { getCostumes, getSettings } from '@/lib/data'
import { pageMetadata } from '@/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return pageMetadata({
    title: `Commander un costume sur mesure${s.location ? `, ${s.location}` : ''}`,
    description: "Décrivez le costume que vous imaginez : époque, usage, tailles, budget. Première piste et ordre de prix sous quelques jours, devis gratuit et sans engagement.",
    path: '/commande',
  })
}

/** La suite, une fois la demande envoyée. */
const NEXT = [
  { title: 'Première réponse', text: 'Sous quelques jours, avec une première piste et un ordre de prix.' },
  { title: 'Croquis et devis', text: 'Je dessine la pièce et chiffre le travail. Gratuit, sans engagement.' },
  { title: 'Patron et couture', text: 'À vos mesures, avec un ou deux essayages.' },
]

/** Reprend ce que le site annonce déjà ailleurs (étapes de l'accueil, mentions légales). */
const QUESTIONS = [
  { q: 'Le devis est-il payant ?', a: "Non. Le devis est gratuit et sans engagement : je dessine la pièce, propose les matières et chiffre le travail avant toute commande." },
  { q: 'Que faut-il indiquer dans la demande ?', a: "L'époque ou l'univers, l'usage prévu, les tailles, les couleurs, la date souhaitée et un budget indicatif. Des images d'inspiration aident beaucoup." },
  { q: "Combien d'essayages faut-il prévoir ?", a: 'Un ou deux, selon la pièce. Le patron est tracé à vos mesures.' },
  { q: 'Comment récupérer le costume ?', a: "En main propre ou par envoi, avec ses conseils d'entretien." },
  { q: 'Faites-vous des retouches ?', a: 'Oui. Choisissez « Retouche ou réparation » dans le formulaire et décrivez la pièce, si possible avec des photos.' },
  { q: 'Qui voit les photos que je joins ?', a: "Moi seulement. Elles servent à préparer la réponse et ne sont jamais publiées sur le site." },
]

type Props = { searchParams: Promise<{ type?: string; email?: string; costume?: string }> }

export default async function Page({ searchParams }: Props) {
  const [{ type, email, costume }, costumes] = await Promise.all([searchParams, getCostumes()])
  return (
    <>
      <Panel top page>
        <div className="order">
          <header className="order__head">
            <h1>Proposer un projet</h1>
            <Flourish />
            <p>Décrivez la pièce que vous imaginez. Plus la demande est précise, plus ma première réponse le sera.</p>
          </header>
          <InquiryForm defaultType={type} defaultEmail={email} defaultCostume={costume} costumes={costumes.flatMap((c) => (c.slug ? [{ slug: c.slug, name: c.name }] : []))} />
          <aside className="order__next">
            <h2>Et ensuite ?</h2>
            <Steps steps={NEXT} />
          </aside>
        </div>
      </Panel>
      <Panel page>
        <OrnateTitle>Questions fréquentes</OrnateTitle>
        <Faq items={QUESTIONS} />
      </Panel>
    </>
  )
}
