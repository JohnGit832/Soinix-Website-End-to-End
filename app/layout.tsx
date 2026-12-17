import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { SITE } from '@/lib/site'
import { isIndexableDeployment } from '@/lib/indexing'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'
import { GoogleTagManager } from '@/components/site/google-tag-manager'
import { ConsentManager } from '@/components/site/consent-manager'
import './globals.css'

/** Only the production deployment (soinix.com) is indexable. Preview and development builds are noindex. */
const IS_INDEXABLE_DEPLOYMENT = isIndexableDeployment()

/**
 * Motion components server-render their initial state (opacity 0) and animate in after hydration.
 * Without JavaScript that state never changes, so reveal it. JS-enabled visitors are unaffected.
 */
const NO_SCRIPT_REVEAL = '[style*="opacity:0"]{opacity:1!important;transform:none!important}'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: '%s | Soinix Growth Technologies',
  },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE.url,
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: IS_INDEXABLE_DEPLOYMENT ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`} suppressHydrationWarning>
      <head>
        <link rel="describedby" href={`${SITE.url}/llms.txt`} type="text/plain" />
        <noscript>
          <style>{NO_SCRIPT_REVEAL}</style>
        </noscript>
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-ink px-4 py-2 text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="main">{children}</div>
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <ConsentManager />
        {IS_INDEXABLE_DEPLOYMENT && <GoogleTagManager />}
      </body>
    </html>
  )
}
