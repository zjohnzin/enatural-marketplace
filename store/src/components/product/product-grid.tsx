'use client'

import { useEffect, useRef } from 'react'
import { Skeleton } from '@/components/ui/skeleton'
import { ProductCard } from '@/components/product/product-card'
import type { YampiProduct } from '@/lib/yampi'

interface ProductGridProps {
  products: YampiProduct[]
  loading?: boolean
  /** When true, renders grid only (no section wrapper, header, or CTA) */
  bare?: boolean
  /** Number of skeleton cards to show (default: 8) */
  skeletonCount?: number
}

function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-[--radius-xl] shadow-[--shadow-card] overflow-hidden">
      {/* Image placeholder */}
      <Skeleton className="aspect-square w-full rounded-none" />
      {/* Content */}
      <div className="p-4 lg:p-5 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="space-y-1.5 pt-1">
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-6 w-2/5" />
          <Skeleton className="h-3 w-3/5" />
        </div>
      </div>
    </div>
  )
}

function StaggeredCard({ children, index }: { children: React.ReactNode; index: number }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReducedMotion) {
      el.style.opacity = '1'
      el.style.transform = 'none'
      return
    }

    // Set initial state
    el.style.opacity = '0'
    el.style.transform = 'translateY(32px)'

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.style.transition = 'opacity 600ms cubic-bezier(0.22, 1, 0.36, 1), transform 600ms cubic-bezier(0.22, 1, 0.36, 1)'
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }, index * 100) // Stagger by 100ms per card
          observer.unobserve(el)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [index])

  return <div ref={ref}>{children}</div>
}

export function ProductGrid({
  products,
  loading = false,
  bare = false,
  skeletonCount = 8,
}: ProductGridProps) {
  const grid = (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6">
      {loading
        ? Array.from({ length: skeletonCount }, (_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        : products.map((product, index) => (
            <StaggeredCard key={product.id} index={index}>
              <ProductCard product={product} index={index} />
            </StaggeredCard>
          ))}
    </div>
  )

  if (bare) return grid

  return (
    <section id="produtos" className="py-16 lg:py-24">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            Seleção Premium
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-4 tracking-tight">
            Os mais desejados da semana
          </h2>
          <p className="text-base sm:text-lg text-green-800/60 max-w-xl mx-auto leading-relaxed mb-5">
            Suplementos naturais criteriosamente selecionados, com avaliações reais e resultados comprovados por milhares de clientes.
          </p>
          <div className="section-divider">
            <svg
              className="w-5 h-5 text-green-400"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
            </svg>
          </div>
        </div>

        {grid}

        {/* CTA below grid */}
        <div className="text-center mt-10">
          <a
            href="/produtos"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-[--radius-md] border-2 border-green-700 text-green-700 font-medium text-base hover:bg-green-700 hover:text-white hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 min-h-[48px]"
          >
            Ver Todos os Produtos
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
