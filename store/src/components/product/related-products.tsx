import { ProductCard } from '@/components/product/product-card'
import type { YampiProduct } from '@/lib/yampi'

interface RelatedProductsProps {
  products: YampiProduct[]
}

export function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center mb-8">
        <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
          Voce Tambem Vai Gostar
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-green-900 tracking-tight">
          Produtos Relacionados
        </h2>
      </div>

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex lg:grid lg:grid-cols-4 gap-4 lg:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
        {products.slice(0, 4).map((product) => (
          <div
            key={product.id}
            className="w-[260px] sm:w-[280px] lg:w-auto flex-none snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  )
}
