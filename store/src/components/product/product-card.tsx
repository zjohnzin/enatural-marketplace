import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatBRL } from '@/lib/utils'
import type { YampiProduct } from '@/lib/yampi'

interface ProductCardProps {
  product: YampiProduct
  className?: string
}

function StarRating({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalf = rating - fullStars >= 0.5

  return (
    <div className="flex items-center gap-1" aria-label={`${rating} de 5 estrelas`}>
      <div className="flex items-center gap-px">
        {Array.from({ length: 5 }, (_, i) => (
          <svg
            key={i}
            className={`w-3.5 h-3.5 ${
              i < fullStars
                ? 'text-earth-500'
                : i === fullStars && hasHalf
                  ? 'text-earth-300'
                  : 'text-gray-200'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <span className="text-xs text-gray-500 font-body ml-0.5">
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

  return (
    <Card
      className={className}
      style={{
        animationFillMode: 'both',
      }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-cream-dark group">
        {firstImage ? (
          <Image
            src={firstImage.url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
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

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-3 left-3">
            <Badge variant="sale">-{discountPercent}%</Badge>
          </div>
        )}

        {/* Category Badge */}
        {firstCategory && (
          <div className="absolute top-3 right-3">
            <Badge variant="category">{firstCategory.name}</Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="p-4 space-y-2.5">
        {/* Product Name */}
        <h3 className="font-display text-base leading-snug text-green-900 line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Star Rating */}
        <StarRating rating={product.rating} />

        {/* Pricing */}
        <div className="space-y-0.5 pt-1">
          {discountPercent > 0 && (
            <p className="text-xs text-gray-400 line-through font-body">
              De {formatBRL(priceSale)}
            </p>
          )}
          <p className="text-lg font-bold text-green-700 font-body">
            {formatBRL(priceDiscount > 0 ? priceDiscount : priceSale)}
          </p>
          {firstSku?.prices?.[0]?.installments &&
            firstSku.prices[0].installments.length > 1 && (
              <p className="text-xs text-gray-500 font-body">
                ou {firstSku.prices[0].installments[firstSku.prices[0].installments.length - 1].quantity}x de{' '}
                {formatBRL(firstSku.prices[0].installments[firstSku.prices[0].installments.length - 1].value)}{' '}
                sem juros
              </p>
            )}
        </div>
      </CardContent>
    </Card>
  )
}
