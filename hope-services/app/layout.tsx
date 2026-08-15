import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { Toaster } from 'sonner'
import './globals.css'

const heading = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-heading',
})

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://hopeservicesdrc.com'),
  title: {
    default: 'Hope Services — Création d’entreprise, agréments & digital en RDC',
    template: '%s | Hope Services',
  },
  description:
    'Hope Services accompagne particuliers et entreprises à Kinshasa : création d’entreprise, obtention d’agréments et autorisations en RDC, développement de sites internet et d’applications de gestion.',
  keywords: [
    'création entreprise RDC',
    'agréments RDC',
    'autorisations Kinshasa',
    'site internet Kinshasa',
    'application de gestion',
    'Hope Services',
  ],
  openGraph: {
    title: 'Hope Services — Vos démarches administratives et digitales en RDC',
    description:
      'Création d’entreprise, agréments et autorisations, sites internet et applications de gestion à Kinshasa.',
    type: 'website',
    locale: 'fr_FR',
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`light ${heading.variable} ${body.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <WhatsappFloat />
        <Toaster position="top-center" richColors closeButton />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
