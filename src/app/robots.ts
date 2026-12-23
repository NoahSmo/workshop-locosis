import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // /api/media/file : les photos du site, à laisser aux moteurs d'images et aux aperçus de partage.
  return { rules: { userAgent: '*', allow: ['/', '/api/media/file/'], disallow: ['/admin', '/api/'] }, sitemap: `${SITE_URL}/sitemap.xml` }
}
