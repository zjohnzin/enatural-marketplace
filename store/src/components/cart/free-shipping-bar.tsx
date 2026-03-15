'use client'

/**
 * FreeShippingBar -- Progress bar showing how close the customer is
 * to free shipping.
 *
 * Two variants:
 *   - 'drawer' (inside mini cart): full progress bar with text
 *   - 'banner' (top of page): slim fixed bar, only when cart has items
 */

import { useCart } from '@/components/cart/cart-provider'
import { freeShippingRemaining, FREE_SHIPPING_THRESHOLD } from '@/lib/cart/utils'
import { formatBRL } from '@/lib/utils'

interface FreeShippingBarProps {
  variant: 'drawer' | 'banner'
}

export function FreeShippingBar({ variant }: FreeShippingBarProps) {
  const { subtotal, itemCount } = useCart()
  const remaining = freeShippingRemaining(subtotal)
  const isFree = remaining === 0
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  // Banner variant: only render when cart has items
  if (variant === 'banner' && itemCount === 0) return null

  if (variant === 'banner') {
    return (
      <div className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
        <div className="bg-green-700 text-white text-center py-1.5 px-4">
          <p className="text-xs font-medium">
            {isFree ? (
              <>Parabens! Voce ganhou <strong>FRETE GRATIS!</strong></>
            ) : (
              <>Falta <strong>{formatBRL(remaining)}</strong> para <strong>FRETE GRATIS!</strong></>
            )}
          </p>
          {/* Slim progress bar */}
          <div className="mt-1 mx-auto max-w-xs h-1 rounded-full bg-green-900/30 overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    )
  }

  // Drawer variant
  return (
    <div className="px-4 py-3 bg-green-50 rounded-[--radius-md]">
      <p className="text-sm text-green-800 text-center mb-2">
        {isFree ? (
          <span className="font-semibold text-green-700">
            Parabens! Voce ganhou FRETE GRATIS!
          </span>
        ) : (
          <>
            Falta <strong className="text-green-700">{formatBRL(remaining)}</strong> para{' '}
            <strong className="text-green-700">FRETE GRATIS!</strong>
          </>
        )}
      </p>
      <div className="h-2 rounded-full bg-cream-dark overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${progress}%`,
            backgroundColor: isFree ? 'var(--color-green-500)' : 'var(--color-green-400)',
          }}
        />
      </div>
    </div>
  )
}
