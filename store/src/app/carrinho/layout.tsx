import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Carrinho | Ge Naturais',
  description: 'Reveja os seus produtos e finalize a sua compra de suplementos naturais.',
}

export default function CarrinhoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
