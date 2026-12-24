import { Panel } from '@/components/layout/Panel'
import { StainedGlass } from '@/components/ornaments'
import { CapsLink } from '@/components/ui/Button'
import { Steps } from '@/components/ui/Steps'

const STEPS = [
  { title: 'Premier échange', text: "Vous décrivez le costume, l'époque, l'usage et votre budget.", note: 'Par le formulaire ou par email' },
  { title: 'Croquis et devis', text: 'Je dessine la pièce, propose les matières et chiffre le travail.', note: 'Devis gratuit, sans engagement' },
  { title: 'Patron et couture', text: 'Patron à vos mesures, essayages, finitions à la main.', note: 'Un ou deux essayages selon la pièce' },
  { title: 'Remise du costume', text: "Vous repartez avec la pièce et ses conseils d'entretien.", note: 'En main propre ou par envoi' },
]

/** Déroulé d'une commande. */
export function Process() {
  return (
    <Panel className="craft on-dark">
      <StainedGlass />
      <div className="craft__body">
        <h2>Une commande, pas à pas</h2>
        <Steps steps={STEPS} />
        <CapsLink href="/commande">Proposer un projet</CapsLink>
      </div>
    </Panel>
  )
}
