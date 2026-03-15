'use client'

import { useState, useCallback, useRef } from 'react'
import { KitSelector } from '@/components/product/kit-selector'
import { StickyCta } from '@/components/sections/sticky-cta'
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
  const [selectedSku, setSelectedSku] = useState<YampiSku | null>(
    skus[1] ?? skus[0] ?? null
  )
  const [selectedKitSize, setSelectedKitSize] = useState<1 | 3 | 5>(3)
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

  return (
    <>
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
