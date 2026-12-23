import { notFound } from 'next/navigation'

/**
 * Toute adresse inconnue : affiche not-found.tsx dans la mise en page du site.
 * Sans cette route, Next sert sa page 404 en anglais (l'app a deux layouts racines : site et admin).
 */
export default function Page() {
  notFound()
}
