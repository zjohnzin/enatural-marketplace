'use client'

import { useState, useCallback, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { formatBRL } from '@/lib/utils'
import { useCart } from '@/components/cart/cart-provider'
import { Badge } from '@/components/ui/badge'
import type { YampiSku } from '@/lib/yampi/types'

interface KitSelectorProps {
  skus: YampiSku[]
  productName: string
  productSlug: string
  productImage: string
  productId: number
  onKitChange?: (index: number) => void
  externalBuyTrigger?: number
}

const kitLabels: Record<number, { label: string; kitSize: 1 | 3 | 5 }> = {
  0: { label: '1 Pote', kitSize: 1 },
  1: { label: '3 Potes', kitSize: 3 },
  2: { label: '5 Potes', kitSize: 5 },
}

export function KitSelector({
  skus,
  productName,
  productSlug,
  productImage,
  productId,
  onKitChange,
  externalBuyTrigger,
}: KitSelectorProps) {
  const [selectedIndex, setSelectedIndex] = useState(1) // 3-potes default
  const { dispatch } = useCart()
  const [adding, setAdding] = useState(false)

  const handleAddToCart = useCallback(() => {
    const sku = skus[selectedIndex]
    if (!sku) return

    const kit = kitLabels[selectedIndex]
    if (!kit) return

    setAdding(true)

    dispatch({
      type: 'ADD_ITEM',
      payload: {
        productId,
        skuId: sku.id,
        name: productName,
        slug: productSlug,
        image: productImage,
        quantity: 1,
        kitSize: kit.kitSize,
        priceSale: sku.price_sale,
        priceDiscount: sku.price_discount,
      },
    })

    // Reset after animation
    setTimeout(() => setAdding(false), 1000)
  }, [skus, selectedIndex, dispatch, productId, productName, productSlug, productImage])

  // Handle external buy trigger from sticky CTA
  useEffect(() => {
    if (externalBuyTrigger && externalBuyTrigger > 0) {
      handleAddToCart()
    }
  }, [externalBuyTrigger, handleAddToCart])

  const handleSelectKit = useCallback(
    (index: number) => {
      setSelectedIndex(index)
      onKitChange?.(index)
    },
    [onKitChange]
  )

  if (skus.length < 3) return null

  return (
    <div className="w-full">
      {/* Kit Cards */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {skus.slice(0, 3).map((sku, index) => {
          const kit = kitLabels[index]
          if (!kit) return null

          const isSelected = selectedIndex === index
          const unitPrice = sku.price_discount / kit.kitSize
          const originalUnitPrice = sku.price_sale / kit.kitSize

          // Calculate savings percentage vs single unit price
          const singleUnitPrice = skus[0]?.price_discount ?? 0
          const savingsPercent =
            kit.kitSize > 1 && singleUnitPrice > 0
              ? Math.round((1 - unitPrice / singleUnitPrice) * 100)
              : 0

          return (
            <button
              key={sku.id}
              type="button"
              onClick={() => handleSelectKit(index)}
              className={cn(
                'relative flex flex-col items-center p-3 sm:p-4 rounded-[--radius-lg] border-2 transition-all duration-200 text-center min-h-[140px]',
                isSelected
                  ? 'border-green-600 bg-green-50/50 shadow-md'
                  : 'border-green-100 bg-white hover:border-green-300'
              )}
            >
              {/* "Mais Vendido" badge on 3-potes */}
              {index === 1 && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                  <Badge variant="croBestseller" className="text-[10px] px-2 py-0.5 whitespace-nowrap">
                    Mais Vendido
                  </Badge>
                </div>
              )}

              {/* Kit Label */}
              <span className={cn(
                'text-sm sm:text-base font-semibold mt-1',
                isSelected ? 'text-green-900' : 'text-green-800'
              )}>
                {kit.label}
              </span>

              {/* Unit Price */}
              <span className="text-xs text-green-700/50 line-through mt-1">
                {formatBRL(originalUnitPrice)}/un
              </span>
              <span className={cn(
                'text-xs sm:text-sm font-medium',
                isSelected ? 'text-green-700' : 'text-green-700/70'
              )}>
                {formatBRL(unitPrice)}/un
              </span>

              {/* Total Price */}
              <span className={cn(
                'text-lg sm:text-xl font-bold mt-1',
                isSelected ? 'text-green-700' : 'text-green-800'
              )}>
                {formatBRL(sku.price_discount)}
              </span>

              {/* Savings Badge */}
              {savingsPercent > 0 && (
                <span className="mt-1 text-[10px] sm:text-xs font-medium text-terracotta bg-terracotta/10 px-2 py-0.5 rounded-full">
                  Economize {savingsPercent}%
                </span>
              )}

              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-green-600 flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* CTA Button */}
      <button
        type="button"
        data-cta-product={productSlug}
        onClick={handleAddToCart}
        disabled={adding}
        className={cn(
          'w-full mt-4 py-3.5 rounded-[--radius-md] text-white text-base sm:text-lg font-bold min-h-[52px] transition-all duration-300 shadow-lg',
          adding
            ? 'bg-green-600 scale-[0.98]'
            : 'bg-green-700 hover:bg-green-800 hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.98]'
        )}
      >
        {adding ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5 animate-[scaleIn_0.3s_ease-out]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 13l4 4L19 7" />
            </svg>
            Adicionado!
          </span>
        ) : (
          'COMPRAR AGORA'
        )}
      </button>
    </div>
  )
}
