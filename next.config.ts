import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

// Une seule adresse pour Google : l'autre variante (avec ou sans www) redirige vers NEXT_PUBLIC_SITE_URL.
const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000')
const otherHost = site.host.startsWith('www.') ? site.host.slice(4) : `www.${site.host}`

const nextConfig: NextConfig = {
  redirects: async () => [
    { source: '/:path*', has: [{ type: 'host', value: otherHost.replaceAll('.', '\\.') }], destination: `${site.origin}/:path*`, permanent: true },
    // Anciennes adresses des filtres.
    { source: '/realisations', has: [{ type: 'query', key: 'cat', value: '(?<cat>historique|fantasy|scene|cosplay|autre)' }], destination: '/realisations/categorie/:cat', permanent: true },
  ],
  output: 'standalone',
  images: {
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
      { pathname: '/logo.png' },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
