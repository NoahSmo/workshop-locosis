'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

export type NavLink = { href: string; label: string }

const isCurrent = (href: string, path: string) => (href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`))

/** Navigation du site : barre sur grand écran, menu dépliant sur mobile (fonctionne sans JavaScript). */
export function SiteNav({ links }: { links: NavLink[] }) {
  const path = usePathname()
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => menu.current?.removeAttribute('open')

  // Referme le menu : changement de page, clic à côté, Échap (le focus revient sur le bouton).
  useEffect(close, [path])
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !menu.current?.open) return
      close()
      menu.current.querySelector('summary')?.focus()
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const items = links.map((l) => (
    <Link key={l.href} href={l.href} className="caps" aria-current={isCurrent(l.href, path) ? 'page' : undefined} onClick={close}>
      {l.label}
    </Link>
  ))

  return (
    <>
      <nav className="nav" aria-label="Navigation principale">{items}</nav>
      <details className="menu" ref={menu}>
        <summary className="caps">Menu</summary>
        <nav aria-label="Navigation mobile">{items}</nav>
      </details>
    </>
  )
}
