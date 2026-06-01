import Image from 'next/image'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { formatBRL } from '@/lib/utils'
import type { YampiProduct } from '@/lib/yampi'
import type { ProductBadge } from '@/lib/yampi/types'

interface ProductCardProps {
  product: YampiProduct
  className?: string
  index?: number
}

const badgeConfig: Record<
  NonNullable<ProductBadge>,
  { label: string; variant: 'croBestseller' | 'croChoice' | 'croNew' | 'croOffer' }
> = {
  'mais-vendido': { label: 'Mais Vendido', variant: 'croBestseller' },
  'escolha-1': { label: 'Escolha #1', variant: 'croChoice' },
  novo: { label: 'Novo', variant: 'croNew' },
  oferta: { label: 'Oferta', variant: 'croOffer' },
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5

  return (
    <div className="flex items-center gap-1.5" aria-label={`${rating} de 5 estrelas`}>
      <div className="flex items-center gap-px">
        {Array.from({ length: 5 }, (_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < fullStars
                ? 'text-earth-500'
                : i === fullStars && hasHalf
                  ? 'text-earth-300'
                  : 'text-green-100'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-xs text-green-700/60 font-body">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

export function ProductCard({ product, className }: ProductCardProps) {
  const firstSku = product.skus?.[0]
  const firstImage = product.images?.[0]
  const firstCategory = product.categories?.[0]

  const priceSale = firstSku?.price_sale ?? 0
  const priceDiscount = firstSku?.price_discount ?? 0
  const discountPercent =
    priceSale > 0 && priceDiscount > 0 && priceDiscount < priceSale
      ? Math.round((1 - priceDiscount / priceSale) * 100)
      : 0

  const croBadge = product.badge ? badgeConfig[product.badge] : null

  return (
    <Link href={`/produto/${product.slug}`} className="block">
      <article
        className={`group bg-white rounded-[--radius-xl] overflow-hidden card-hover-lift cursor-pointer ${className || ''}`}
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-cream-dark">
          {firstImage ? (
            <Image
              src={firstImage.url}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-green-50">
              <svg
                className="w-16 h-16 text-green-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />

          {/* CRO Badge (top-left) */}
          {croBadge && (
            <div className="absolute top-3 left-3 z-10">
              <Badge variant={croBadge.variant}>{croBadge.label}</Badge>
            </div>
          )}

          {/* Discount Badge (top-left, shifted down if CRO badge present) */}
          {discountPercent > 0 && !croBadge && (
            <div className="absolute top-3 left-3">
              <Badge variant="sale" className="shadow-sm">-{discountPercent}%</Badge>
            </div>
          )}

          {/* Category Badge */}
          {firstCategory && (
            <div className="absolute top-3 right-3">
              <Badge variant="category" className="shadow-sm backdrop-blur-sm bg-cream-dark/90">{firstCategory.name}</Badge>
            </div>
          )}

          {/* Quick add button (appears on hover) */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out">
            <span
              className="flex items-center justify-center w-full py-2.5 rounded-[--radius-md] bg-green-700/95 backdrop-blur-sm text-white text-sm font-medium hover:bg-green-800 transition-colors duration-200 shadow-lg"
            >
              Ver Produto
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 lg:p-5 space-y-2.5">
          {/* Product Name - DM Serif Display for premium feel */}
          <h3 className="font-display text-lg lg:text-xl font-semibold leading-snug text-green-900 line-clamp-2 min-h-[2.75rem] tracking-tight">
            {product.name}
          </h3>

          {/* Star Rating */}
          <StarRating rating={product.rating} />

          {/* Pricing */}
          <div className="space-y-1 pt-1">
            {discountPercent > 0 && (
              <p className="text-sm text-green-700/40 line-through font-body">
                De {formatBRL(priceSale)}
              </p>
            )}
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold text-green-700 font-body tracking-tight">
                {formatBRL(priceDiscount > 0 ? priceDiscount : priceSale)}
              </p>
              {discountPercent > 0 && (
                <span className="text-xs font-medium text-terracotta">
                  {discountPercent}% OFF
                </span>
              )}
            </div>
            {firstSku?.prices?.[0]?.installments &&
              firstSku.prices[0].installments.length > 1 && (
                <p className="text-sm text-green-700/60 font-body">
                  ou {firstSku.prices[0].installments[firstSku.prices[0].installments.length - 1].quantity}x de{' '}
                  {formatBRL(firstSku.prices[0].installments[firstSku.prices[0].installments.length - 1].value)}{' '}
                  sem juros
                </p>
              )}
            <p className="text-xs text-green-600 font-medium flex items-center gap-1">
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <path d="M2 10h20" />
              </svg>
              5% de desconto em pagamento imediato
            </p>
          </div>
        </div>
      </article>
    </Link>
  )
}
