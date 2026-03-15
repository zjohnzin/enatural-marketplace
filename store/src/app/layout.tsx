import type { Metadata } from 'next'
import { Fraunces, Outfit } from 'next/font/google'
import { TopBar } from '@/components/sections/top-bar'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { CartProvider } from '@/components/cart/cart-provider'
import { WhatsAppFloat } from '@/components/sections/whatsapp-float'
import { CookieBanner } from '@/components/sections/cookie-banner'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GE Naturais | Suplementos Naturais',
  description:
    'Suplementos naturais de alta qualidade para emagrecimento, vitalidade e bem-estar. Entrega rapida para todo o Brasil. Produtos com procedencia e eficacia comprovada.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased bg-cream text-gray-900">
        <CartProvider>
          <TopBar />
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
          <CookieBanner />
        </CartProvider>
      </body>
    </html>
  )
}
