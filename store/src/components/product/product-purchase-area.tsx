'use client'

import { useState, useCallback, useRef } from 'react'
import { KitSelector } from '@/components/product/kit-selector'
import { StickyCta } from '@/components/sections/sticky-cta'
import { formatEUR } from '@/lib/utils'
import type { YampiSku } from '@/lib/yampi/types'

interface ProductPurchaseAreaProps {
  skus: YampiSku[]
  productName: string
  productSlug: string
  productImage: string
  productId: number
}

export function ProductPurchaseArea({
  skus,
  productName,
  productSlug,
  productImage,
  productId,
}: ProductPurchaseAreaProps) {
  const defaultIndex = skus.length >= 2 ? 1 : 0
  const [selectedSku, setSelectedSku] = useState<YampiSku | null>(
    skus[defaultIndex] ?? null
  )
  const [selectedKitSize, setSelectedKitSize] = useState<1 | 3 | 5>(
    defaultIndex === 1 ? 3 : 1
  )
  const ctaRef = useRef<HTMLDivElement>(null)
  const [triggerBuy, setTriggerBuy] = useState(0)

  const handleKitChange = useCallback(
    (index: number) => {
      const sku = skus[index] ?? null
      setSelectedSku(sku)
      const kitSizes: Record<number, 1 | 3 | 5> = {
        0: 1,
        1: 3,
        2: 5,
      }
      setSelectedKitSize(kitSizes[index] ?? 1)
    },
    [skus]
  )

  const handleStickyBuy = useCallback(() => {
    setTriggerBuy((prev) => prev + 1)
  }, [])

  // Derive price from selected SKU
  const priceSale = selectedSku?.price_sale ?? 0
  const priceDiscount = selectedSku?.price_discount ?? 0
  const discountPercent =
    priceSale > 0 && priceDiscount > 0 && priceDiscount < priceSale
      ? Math.round((1 - priceDiscount / priceSale) * 100)
      : 0

  return (
    <>
      {/* Dynamic price display */}
      <div className="space-y-1 mb-5">
        {discountPercent > 0 && (
          <p className="text-sm text-green-700/40 line-through">
            De {formatEUR(priceSale)}
          </p>
        )}
        <div className="flex items-baseline gap-3">
          <span className="text-3xl font-bold text-green-700 font-body tracking-tight transition-all duration-200">
            {formatEUR(priceDiscount > 0 ? priceDiscount : priceSale)}
          </span>
          {discountPercent > 0 && (
            <span className="text-sm font-semibold text-white bg-terracotta px-2 py-0.5 rounded-full">
              {discountPercent}% OFF
            </span>
          )}
        </div>
        <p className="text-xs text-green-600 font-medium flex items-center gap-1">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="M2 10h20" />
          </svg>
          5% de desconto a pronto pagamento
        </p>
      </div>

      <div ref={ctaRef}>
        <KitSelector
          skus={skus}
          productName={productName}
          productSlug={productSlug}
          productImage={productImage}
          productId={productId}
          onKitChange={handleKitChange}
          externalBuyTrigger={triggerBuy}
        />
      </div>
      <StickyCta
        productName={productName}
        selectedSku={selectedSku}
        selectedKitSize={selectedKitSize}
        onBuy={handleStickyBuy}
        observeRef={ctaRef}
      />
    </>
  )
}
