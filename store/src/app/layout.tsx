import type { Metadata } from 'next'
import { DM_Serif_Display, Outfit } from 'next/font/google'
import { TopBar } from '@/components/sections/top-bar'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import './globals.css'

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif-display',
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
      className={`${dmSerifDisplay.variable} ${outfit.variable}`}
    >
      <body className="font-body antialiased bg-cream text-gray-900">
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
