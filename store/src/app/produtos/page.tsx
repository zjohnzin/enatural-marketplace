import type { Metadata } from 'next'
import { getProducts, getCategories } from '@/lib/yampi'
import { CatalogClient } from './catalog-client'

export const metadata: Metadata = {
  title: 'Todos os Produtos | GE Naturais',
  description:
    'Explore o nosso catálogo completo de suplementos naturais. Emagrecimento, vitalidade, bem-estar. Portes grátis acima de R$150.',
}

export default async function ProdutosPage() {
  const [productsRes, categoriesRes] = await Promise.all([
    getProducts(),
    getCategories(),
  ])

  return (
    <section className="py-10 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="text-center mb-10">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            Catálogo Completo
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] text-green-900 mb-4 tracking-tight">
            Nossos Produtos
          </h1>
          <p className="text-base sm:text-lg text-green-800/60 max-w-xl mx-auto leading-relaxed">
            Suplementos naturais de alta qualidade para cada objetivo. Encontre o ideal para si.
          </p>
        </div>

        <CatalogClient
          initialProducts={productsRes.data}
          categories={categoriesRes.data}
        />
      </div>
    </section>
  )
}
