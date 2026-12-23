import { Panel } from '@/components/layout/Panel'
import { Spray } from '@/components/ornaments'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'

export default function NotFound() {
  return (
    <Panel top page className="lost">
      <Spray kind="chardon" className="lost__spray" />
      <PageHeader title="Cette page s'est égarée" eyebrow={<p className="lost__code">404</p>}>
        Elle a peut-être été décousue, ou n'a jamais quitté la table de coupe.
      </PageHeader>
      <p className="center"><Button href="/">Retour à l'accueil</Button></p>
    </Panel>
  )
}
