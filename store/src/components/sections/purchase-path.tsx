'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { ScrollAnimate } from '@/components/ui/scroll-animate'

const shortcuts = [
  {
    eyebrow: 'Comece aqui',
    title: 'Campeões de vendas da semana',
    description:
      'Produtos escolhidos por quem percebe do assunto. A decisão mais segura para quem quer começar sem erro.',
    filterTarget: 'Mais Vendidos',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    eyebrow: 'Primeira compra',
    title: 'Produtos a partir de R$29,90',
    description:
      'Entrada acessível para conhecer a qualidade GE Naturais. Comece aos poucos, volte sempre.',
    filterTarget: 'Ate R$50',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
  },
  {
    eyebrow: 'Melhor custo-benefício',
    title: 'Kits com até 25% de desconto',
    description:
      'Combine os suplementos favoritos e poupe. A escolha inteligente para quem leva a saúde a sério.',
    href: '#kits',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42z" />
        <circle cx="6.5" cy="6.5" r="1.5" fill="currentColor" />
      </svg>
    ),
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
      className="py-16 lg:py-24 bg-cream-dark"
      aria-label="Atalhos de compra"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollAnimate animation="fade-up" className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            Atalhos de Compra
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-3 tracking-tight">
            Encontre o caminho mais rápido até ao seu produto ideal
          </h2>
          <p className="text-base sm:text-lg text-green-800/60 max-w-2xl mx-auto leading-relaxed">
            Filtre por objetivo, dieta ou escalão de preço. Cada atalho foi pensado para reduzir a sua indecisão e acelerar a compra.
          </p>
        </ScrollAnimate>

        {/* Shortcut Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-10">
          {shortcuts.map((card, index) => {
            const isLink = 'href' in card
            const Component = isLink ? 'a' : 'button'
            const extraProps = isLink
              ? { href: card.href }
              : {
                  type: 'button' as const,
                  onClick: () => handleShortcutClick(card.filterTarget!),
                }

            return (
              <ScrollAnimate
                key={card.eyebrow}
                animation="fade-up"
                delay={index * 120}
              >
                <Component
                  {...extraProps}
                  className={cn(
                    'text-left p-5 lg:p-6 rounded-[--radius-xl] bg-white border border-green-100 shadow-[--shadow-card] transition-all duration-300 block w-full',
                    'hover:shadow-[--shadow-card-hover] hover:-translate-y-1.5',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2',
                    'min-h-[44px] group'
                  )}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-50 text-green-700 shrink-0 group-hover:bg-green-100 transition-colors duration-300">
                      {card.icon}
                    </div>
                    <span className="text-xs font-medium uppercase tracking-wider text-terracotta">
                      {card.eyebrow}
                    </span>
                  </div>
                  <strong className="block font-display text-lg lg:text-xl font-semibold text-green-900 mb-2 tracking-tight">
                    {card.title}
                  </strong>
                  <span className="text-sm lg:text-base text-green-700/60 leading-relaxed block">
                    {card.description}
                  </span>
                </Component>
              </ScrollAnimate>
            )
          })}
        </div>

        {/* Filter Pills */}
        <ScrollAnimate animation="fade-up" delay={300}>
          <div
            className="flex flex-wrap gap-2 justify-center"
            role="group"
            aria-label="Filtros rápidos de compra"
          >
            {filterPills.map((pill) => (
              <button
                key={pill}
                type="button"
                onClick={() => handleFilterClick(pill)}
                aria-pressed={activeFilter === pill}
                className={cn(
                  'px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 min-h-[44px]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2',
                  activeFilter === pill
                    ? 'bg-green-700 text-white shadow-md hover:bg-green-800 scale-105'
                    : 'bg-white text-green-800 border border-green-200 hover:bg-green-50 hover:border-green-300 hover:shadow-sm'
                )}
              >
                {pill}
              </button>
            ))}
          </div>
        </ScrollAnimate>
      </div>
    </section>
  )
}
