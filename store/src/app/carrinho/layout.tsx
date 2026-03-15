import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Carrinho | Ge Naturais',
  description: 'Revise seus produtos e finalize sua compra de suplementos naturais.',
}

export default function CarrinhoLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
