import type { Metadata } from 'next'
import { Inter, Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'PetitCrochet — Crochê Artesanal de Alto Padrão',
    template: '%s | PetitCrochet',
  },
  description:
    'Peças exclusivas em crochê artesanal. Catálogo premium com opções sob encomenda. Cada peça, uma obra de arte feita com afeto.',
  keywords: ['crochet', 'crochê artesanal', 'moda artesanal', 'peças sob encomenda', 'petit crochet'],
  authors: [{ name: 'PetitCrochet' }],
  creator: 'PetitCrochet',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'PetitCrochet',
    title: 'PetitCrochet — Crochê Artesanal de Alto Padrão',
    description:
      'Peças exclusivas em crochê artesanal. Catálogo premium com opções sob encomenda.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PetitCrochet — Crochê Artesanal de Alto Padrão',
    description: 'Peças exclusivas em crochê artesanal. Catálogo premium com opções sob encomenda.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  )
}
