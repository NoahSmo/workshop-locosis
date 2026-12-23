import type { ReactNode } from 'react'

/**
 * Section de la feuille ; deux sections qui se suivent sont séparées par une frise (CSS).
 * `top` : première section, sous l'en-tête. `page` : page intérieure, contenu au-dessus du décor.
 */
export function Panel({ children, top = false, page = false, className = '' }: { children: ReactNode; top?: boolean; page?: boolean; className?: string }) {
  return <section className={['panel', top && 'panel--top', page && 'page', className].filter(Boolean).join(' ')}>{children}</section>
}
