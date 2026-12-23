import type { Metadata } from 'next'
import { ProjectListing } from '@/components/ProjectListing'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = (): Promise<Metadata> =>
  pageMetadata({
    title: 'Réalisations, costumes sur mesure',
    description: "Costumes historiques, fantasy, de scène et cosplay, dessinés et cousus à l'atelier : photos, matières et temps de travail de chaque pièce.",
    path: '/realisations',
  })

export default function Page() {
  return <ProjectListing />
}
