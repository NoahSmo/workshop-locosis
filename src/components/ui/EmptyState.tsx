import type { ReactNode } from 'react'

/** Message d'une liste vide, avec une issue quand il y en a une. */
export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="center">{children}</p>
}
