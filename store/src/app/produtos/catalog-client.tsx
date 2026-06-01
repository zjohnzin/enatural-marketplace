'use client'

import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { ProductGrid } from '@/components/product/product-grid'
import type { YampiProduct, YampiCategory } from '@/lib/yampi'

interface CatalogClientProps {
  initialProducts: YampiProduct[]
  categories: YampiCategory[]
}

type SortOption = 'mais-vendidos' | 'menor-preco' | 'maior-preco' | 'mais-recentes'

export function CatalogClient({ initialProducts, categories }: CatalogClientProps) {
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('mais-vendidos')

  const filteredProducts = useMemo(() => {
    let result = [...initialProducts]

    // Filter by category
    if (activeCategory !== null) {
      result = result.filter((p) =>
        p.categories?.some((c) => c.id === activeCategory)
      )
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter((p) => p.name.toLowerCase().includes(q))
    }

    // Sort
    switch (sortBy) {
      case 'menor-preco':
        result.sort((a, b) => {
          const aPrice = a.skus?.[0]?.price_discount ?? 0
          const bPrice = b.skus?.[0]?.price_discount ?? 0
          return aPrice - bPrice
        })
        break
      case 'maior-preco':
        result.sort((a, b) => {
          const aPrice = a.skus?.[0]?.price_discount ?? 0
          const bPrice = b.skus?.[0]?.price_discount ?? 0
          return bPrice - aPrice
        })
        break
      case 'mais-recentes':
        result.sort((a, b) => b.id - a.id)
        break
      case 'mais-vendidos':
      default:
        // Keep original order (mock order = bestsellers)
        break
    }

    return result
  }, [initialProducts, activeCategory, searchQuery, sortBy])

  return (
    <div>
      {/* Controls Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
        {/* Category Filter — Dropdown on mobile, tabs on sm+ */}
        <div className="w-full sm:w-auto">
          {/* Mobile: Select dropdown */}
          <select
            value={activeCategory ?? ''}
            onChange={(e) => setActiveCategory(e.target.value ? Number(e.target.value) : null)}
            aria-label="Filtrar por categoria"
            className="sm:hidden w-full h-10 px-4 rounded-full border border-green-200 bg-white text-sm text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%232D6A4F%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_12px_center] bg-no-repeat"
          >
            <option value="">Todas as categorias</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Desktop: Pill tabs */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[36px]',
                activeCategory === null
                  ? 'bg-green-700 text-white shadow-sm'
                  : 'bg-white text-green-800 border border-green-200 hover:border-green-400 hover:bg-green-50'
              )}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[36px]',
                  activeCategory === cat.id
                    ? 'bg-green-700 text-white shadow-sm'
                    : 'bg-white text-green-800 border border-green-200 hover:border-green-400 hover:bg-green-50'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Spacer */}
        <div className="hidden sm:block flex-1" />

        {/* Search + Sort */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search */}
          <div className="relative flex-1 sm:w-[200px]">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              autoComplete="off"
              placeholder="Pesquisar..."
              aria-label="Pesquisar produtos"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-full border border-green-200 bg-white text-sm text-green-900 placeholder:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200"
            />
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Ordenar por"
            className="h-9 px-3 pr-8 rounded-full border border-green-200 bg-white text-sm text-green-800 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200 appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%232D6A4F%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:12px] bg-[right_10px_center] bg-no-repeat"
          >
            <option value="mais-vendidos">Mais vendidos</option>
            <option value="menor-preco">Menor preço</option>
            <option value="maior-preco">Maior preço</option>
            <option value="mais-recentes">Mais recentes</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-green-800/60 mb-6">
        {filteredProducts.length} {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
      </p>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} bare />
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-50 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-green-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <h3 className="font-display text-lg text-green-900 mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-sm text-green-800/60 max-w-sm mx-auto">
            Tente pesquisar com outros termos ou selecione outra categoria.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory(null)
              setSearchQuery('')
            }}
            className="mt-4 px-5 py-2 rounded-full border border-green-200 text-sm font-medium text-green-700 hover:bg-green-50 transition-colors duration-200"
          >
            Limpar filtros
          </button>
        </div>
      )}
    </div>
  )
}
