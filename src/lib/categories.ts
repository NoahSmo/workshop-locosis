import type { Project } from '@/payload-types'

export type Category = NonNullable<Project['category']>

type CategoryInfo = {
  /** Libellé court : filtres, fil d'Ariane, accueil. */
  label: string
  /** Désigne une pièce, dans les titres pour Google. */
  piece: string
  /** Titre et introduction de la page de la catégorie. */
  title: string
  intro: string
}

/** Dans l'ordre d'affichage. Les clés viennent de la collection Projects. */
export const CATEGORIES: Record<Category, CategoryInfo> = {
  historique: {
    label: 'Historique',
    piece: 'costume historique',
    title: 'Costumes historiques sur mesure',
    intro: "Robes, redingotes, pourpoints : des pièces inspirées d'une époque précise, pour la reconstitution, le bal costumé ou la scène.",
  },
  fantasy: {
    label: 'Fantasy',
    piece: 'costume fantasy',
    title: 'Costumes fantasy sur mesure',
    intro: "Elfes, mages, aventuriers : des costumes d'univers imaginaires, pour le jeu de rôle grandeur nature, les festivals et les tournages.",
  },
  scene: {
    label: 'Scène',
    piece: 'costume de scène',
    title: 'Costumes de scène et de théâtre',
    intro: "Des costumes pour le théâtre, la danse et l'opéra, dessinés pour se lire de loin et laisser l'interprète bouger.",
  },
  cosplay: {
    label: 'Cosplay',
    piece: 'cosplay sur mesure',
    title: 'Cosplay sur mesure',
    intro: "Un personnage de jeu, de film ou d'animation, adapté à vos mesures à partir de vos images de référence.",
  },
  autre: {
    label: 'Autre',
    piece: 'costume sur mesure',
    title: 'Autres costumes sur mesure',
    intro: 'Les pièces qui ne rentrent dans aucune case : accessoires, commandes particulières et essais.',
  },
}

export const isCategory = (v: string | undefined): v is Category => Boolean(v && Object.hasOwn(CATEGORIES, v))

export const categoryHref = (c: Category) => `/realisations/categorie/${c}`

/** Catégories qui contiennent au moins une réalisation. */
export const presentCategories = (projects: Pick<Project, 'category'>[]) =>
  (Object.keys(CATEGORIES) as Category[]).filter((c) => projects.some((p) => p.category === c))
