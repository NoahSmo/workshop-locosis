import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { getSettings } from '@/lib/data'

/** Catalogue désactivé : vérifié ici, avant l'affichage du squelette, pour répondre un vrai statut 404. */
export default async function Layout({ children }: { children: ReactNode }) {
  if (!(await getSettings()).catalogueEnabled) notFound()
  return children
}
