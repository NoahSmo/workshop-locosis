import { Logo } from './Logo'
import { SiteNav } from './SiteNav'

export function Header({ brand, catalogue }: { brand: string; catalogue: boolean }) {
  return (
    <header className="header">
      <Logo brand={brand} />
      <SiteNav
        links={[
          { href: '/', label: 'Accueil' },
          { href: '/realisations', label: 'Réalisations' },
          ...(catalogue ? [{ href: '/catalogue', label: 'Location' }] : []),
          { href: '/a-propos', label: "L'atelier" },
          { href: '/commande', label: 'Contact' },
        ]}
      />
    </header>
  )
}
