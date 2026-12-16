import Link from 'next/link'
import { Flourish, Panel, Spray } from '@/components/ornaments'

export default function NotFound() {
  return (
    <Panel className="panel--top page lost" motif="volute">
      <Spray kind="chardon" className="lost__spray" />
      <header className="page__head">
        <p className="lost__code">404</p>
        <h1>Cette page s'est égarée</h1>
        <Flourish />
        <p>Elle a peut-être été décousue, ou n'a jamais quitté la table de coupe.</p>
      </header>
      <p className="center"><Link href="/" className="btn">Retour à l'accueil</Link></p>
    </Panel>
  )
}
