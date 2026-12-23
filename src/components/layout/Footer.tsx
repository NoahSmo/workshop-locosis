import Link from 'next/link'
import type { SiteSetting } from '@/payload-types'
import { Flourish, SocialIcon, Spray } from '@/components/ornaments'
import { InlineEmailForm } from '@/components/ui/InlineEmailForm'
import { Logo, Monogram } from './Logo'

export function Footer({ s }: { s: SiteSetting }) {
  return (
    <footer className="footer on-dark">
      <Spray kind="pavot" className="footer__spray footer__spray--l" />
      <Spray kind="glycine" className="footer__spray footer__spray--r" flip />
      <div className="footer__cta">
        <h2>Un costume en tête ?</h2>
        <Flourish />
        <p>Laissez votre adresse, puis décrivez la pièce que vous imaginez. Je vous réponds avec une première piste et un ordre de prix.</p>
        <InlineEmailForm id="footer-email" action="/commande" submit="Proposer un projet" />
      </div>
      <div className="footer__bottom">
        <Logo brand={s.brandName} mark={false} />
        <div className="footer__center">
          {!!s.socials?.length && (
            <ul className="footer__socials">
              {s.socials.map((x) => (
                <li key={x.id}><a href={x.url} target="_blank" rel="noopener noreferrer"><SocialIcon label={x.label} /></a></li>
              ))}
            </ul>
          )}
          <p>
            {s.contactEmail && <><a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>{' '}</>}
            {s.location && <span>{s.location}</span>}
          </p>
          <p className="footer__legal">© {new Date().getFullYear()} {s.brandName}. <Link href="/mentions-legales">Mentions légales</Link></p>
        </div>
        <Monogram className="footer__crest" size={140} />
      </div>
    </footer>
  )
}
