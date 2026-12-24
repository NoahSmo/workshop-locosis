import type { ReactNode } from 'react'
import { Flourish } from '@/components/ornaments'

/** Titre de page centré, filet en coup de fouet, introduction facultative. */
export function PageHeader({ title, eyebrow, children }: { title: string; eyebrow?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page__head">
      {eyebrow}
      <h1>{title}</h1>
      <Flourish />
      {children && <p>{children}</p>}
    </header>
  )
}
