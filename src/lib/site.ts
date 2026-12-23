/** Adresse publique du site, sans barre finale. Figée au build (NEXT_PUBLIC_…). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/+$/, '')

export const absoluteUrl = (path: string) => (/^https?:/.test(path) ? path : `${SITE_URL}${path === '/' ? '' : path}`)
