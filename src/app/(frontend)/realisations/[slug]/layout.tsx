import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { getProject } from '@/lib/data'

/** Fiche inconnue : vérifiée ici, avant l'affichage du squelette, pour répondre un vrai statut 404. */
export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ slug: string }> }) {
  if (!(await getProject((await params).slug))) notFound()
  return children
}
