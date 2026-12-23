import type { Media } from '@/payload-types'

export type MediaRef = number | Media | null | undefined
export type MediaSize = 'thumb' | 'card' | 'large'

/** Adresse d'une image Payload à la taille voulue ; null si la relation n'est pas chargée. */
export const mediaUrl = (m: MediaRef, size: MediaSize = 'card') => {
  if (!m || typeof m === 'number') return null
  return m.sizes?.[size]?.url || m.url || null
}
