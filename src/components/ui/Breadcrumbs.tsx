import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

export type Crumb = { href: string; label: string }

export function Breadcrumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  return (
    <nav className="crumbs" aria-label="Fil d'Ariane">
      <JsonLd data={breadcrumbJsonLd([{ href: '/', label: 'Accueil' }, ...trail, { label: current }])} />
      {trail.map((c) => <Link key={c.href} href={c.href}>{c.label}</Link>)}
      <span aria-current="page">{current}</span>
    </nav>
  )
}
