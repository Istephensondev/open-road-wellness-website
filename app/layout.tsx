import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { getLocalBusinessJsonLd } from '@/lib/seo'
import { OG_IMAGE, SITE_NAME, SITE_TAGLINE, SITE_URL } from '@/lib/site'
import { MobileCta } from '@/components/mobile-cta'
import './globals.css'

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#f8f3ed',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Hypnosis & Meditation | ${SITE_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: `${SITE_NAME} — ${SITE_TAGLINE}. Certified hypnosis and group guided meditations in Nashville, TN and virtually worldwide.`,
  keywords: [
    '5D Unleashed',
    'hypnosis Nashville TN',
    'higher self hypnosis',
    'group guided meditation Nashville',
    'hypnosis for stress Nashville',
    'guided meditation Tennessee',
  ],
  authors: [{ name: 'Ivy', url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: `Certified hypnosis and group guided meditations to awaken your higher self. Based in Nashville, TN with virtual sessions worldwide.`,
    images: [
      {
        url: OG_IMAGE,
        alt: `${SITE_NAME} logo`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: `Hypnosis and group guided meditations to awaken your higher self.`,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  other: {
    'geo.region': 'US-TN',
    'geo.placename': 'Nashville',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = getLocalBusinessJsonLd()

  return (
    <html lang="en">
      <body className={`${inter.variable} ${display.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <MobileCta />
        <Analytics />
      </body>
    </html>
  )
}
