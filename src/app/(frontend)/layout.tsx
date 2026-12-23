import React from 'react'
import type { Metadata } from 'next'
import { Macondo_Swash_Caps, Cormorant_Garamond } from 'next/font/google'
import '@/styles/index.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { SheetCorners } from '@/components/ornaments'
import { JsonLd } from '@/components/JsonLd'
import { getSettings } from '@/lib/data'
import { siteJsonLd } from '@/lib/seo'
import { SITE_URL } from '@/lib/site'

const display = Macondo_Swash_Caps({ subsets: ['latin'], weight: '400', variable: '--font-display' })
const body = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'], variable: '--font-body' })

// Contenu géré dans l'admin : rendu à la demande, jamais figé au build.
export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings()
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: s.brandName, template: `%s — ${s.brandName}` },
    // Autorise les grandes images et les extraits complets dans les résultats.
    robots: { 'max-image-preview': 'large', 'max-snippet': -1 },
    verification: s.googleVerification ? { google: s.googleVerification } : undefined,
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        <JsonLd data={siteJsonLd(s)} />
        <div className="shell">
          <Header brand={s.brandName} catalogue={Boolean(s.catalogueEnabled)} />
          <main>
            <SheetCorners />
            {children}
          </main>
          <Footer s={s} />
        </div>
      </body>
    </html>
  )
}
