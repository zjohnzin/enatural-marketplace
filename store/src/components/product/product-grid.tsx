import { Skeleton } from '@/components/ui/skeleton'
import { ProductCard } from '@/components/product/product-card'
import type { YampiProduct } from '@/lib/yampi'

interface ProductGridProps {
  products: YampiProduct[]
  loading?: boolean
}

function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-[--radius-xl] shadow-[--shadow-card] overflow-hidden">
      {/* Image placeholder */}
      <Skeleton className="aspect-square w-full rounded-none" />
      {/* Content */}
      <div className="p-4 space-y-3">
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

export function ProductGrid({ products, loading = false }: ProductGridProps) {
  return (
    <section id="produtos" className="py-12 lg:py-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3">
            Nossos Produtos
          </h2>
          <div className="w-16 h-0.5 bg-green-500 mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 8 }, (_, i) => (
                <ProductCardSkeleton key={i} />
              ))
            : products.map((product, index) => (
                <div
                  key={product.id}
                  className="motion-safe:animate-[fadeInUp_0.4s_ease-out_both]"
                  style={{
                    animationDelay: `${index * 80}ms`,
                  }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
        </div>
      </div>
    </section>
  )
}
