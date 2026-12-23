import Link from 'next/link'

export type Chip = { href: string; label: string; active: boolean }

/** Rangée de filtres : des liens, pour que chaque filtre ait son adresse. */
export function FilterChips({ label, chips }: { label: string; chips: Chip[] }) {
  return (
    <nav className="filters" aria-label={label}>
      {chips.map((c) => (
        <Link key={c.href} className="chip caps" href={c.href} aria-current={c.active ? 'true' : undefined}>{c.label}</Link>
      ))}
    </nav>
  )
}
