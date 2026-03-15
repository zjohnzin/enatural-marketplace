'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

const shortcuts = [
  {
    eyebrow: 'Comece aqui',
    title: 'Os campeoes de venda da semana',
    description:
      'Perfeito para quem quer comprar com mais confianca e menos indecisao.',
    filterTarget: 'Mais Vendidos',
  },
  {
    eyebrow: 'Entrada rapida',
    title: 'Produtos ate R$50 para comecar',
    description:
      'Atalhos de menor barreira para a primeira compra e recompra mais frequente.',
    filterTarget: 'Ate R$50',
  },
  {
    eyebrow: 'Economia inteligente',
    title: 'Kits com ate 25% de desconto',
    description:
      'Monte pedidos maiores com mais economia e acelere sua decisao.',
    href: '#kits',
  },
]

const filterPills = [
  'Mais Vendidos',
  'Ate R$50',
  'Vegano',
  'Sem Gluten',
  'Zero Lactose',
  'Imunidade',
  'Energia',
  'Relaxamento',
]

export function PurchasePath() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null)

  const handleFilterClick = useCallback((pill: string) => {
    setActiveFilter((prev) => (prev === pill ? null : pill))
  }, [])

  const handleShortcutClick = useCallback((filterTarget: string) => {
    setActiveFilter(filterTarget)
  }, [])

  return (
    <section
      id="purchase-path"
      className="py-16 lg:py-20 bg-cream-dark"
      aria-label="Atalhos de compra"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-green-600 mb-2">
            Compra Rapida
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3">
            Escolha seu atalho de compra
          </h2>
          <p className="text-sm sm:text-base text-green-800/70 max-w-2xl mx-auto">
            Filtre por objetivo, dieta ou faixa de preco para chegar mais
            rapido ao produto ideal.
          </p>
        </div>

        {/* Shortcut Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-8 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.15s_both]">
          {shortcuts.map((card) => {
            const isLink = 'href' in card
            const Component = isLink ? 'a' : 'button'
            const extraProps = isLink
              ? { href: card.href }
              : {
                  type: 'button' as const,
                  onClick: () => handleShortcutClick(card.filterTarget!),
                }

            return (
              <Component
                key={card.eyebrow}
                {...extraProps}
                className={cn(
                  'text-left p-5 lg:p-6 rounded-[--radius-xl] bg-white border border-green-100 shadow-[--shadow-card] transition-all duration-200',
                  'hover:shadow-[--shadow-card-hover] hover:-translate-y-1',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2',
                  'min-h-[44px]'
                )}
              >
                <span className="text-xs font-medium uppercase tracking-wider text-terracotta">
                  {card.eyebrow}
                </span>
                <strong className="block font-display text-base lg:text-lg text-green-900 mt-2 mb-2">
                  {card.title}
                </strong>
                <span className="text-sm text-green-700/70 leading-relaxed">
                  {card.description}
                </span>
              </Component>
            )
          })}
        </div>

        {/* Filter Pills */}
        <div
          className="flex flex-wrap gap-2 justify-center motion-safe:animate-[fadeInUp_0.5s_ease-out_0.3s_both]"
          role="group"
          aria-label="Filtros rapidos de compra"
        >
          {filterPills.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => handleFilterClick(pill)}
              aria-pressed={activeFilter === pill}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px]',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2',
                activeFilter === pill
                  ? 'bg-green-700 text-white shadow-sm'
                  : 'bg-white text-green-800 border border-green-200 hover:bg-green-50 hover:border-green-300'
              )}
            >
              {pill}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
