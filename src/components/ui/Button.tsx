import Link from 'next/link'
import type { ReactNode } from 'react'
import { StarIcon } from '@/components/ornaments'

type Props = {
  children: ReactNode
  /** Lien si présent, sinon <button type="submit">. */
  href?: string
  /** `accent` : ocre, dans un formulaire en ligne sur fond forêt. */
  variant?: 'primary' | 'accent'
  /** Étoile de broderie en fin de libellé : une seule par page, sur l'action principale. */
  star?: boolean
  disabled?: boolean
}

export function Button({ children, href, variant = 'primary', star = false, disabled }: Props) {
  const className = `btn caps${variant === 'accent' ? ' btn--accent' : ''}`
  const content = <>{children}{star && <StarIcon />}</>
  return href ? (
    <Link href={href} className={className}>{content}</Link>
  ) : (
    <button type="submit" className={className} disabled={disabled}>{content}</button>
  )
}

/** Lien secondaire en petites capitales, souligné d'or. */
export function CapsLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="link-caps caps">{children}</Link>
}
