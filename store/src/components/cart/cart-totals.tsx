'use client'

/**
 * CartTotals -- Summary of subtotal, coupon discount, shipping, and total.
 *
 * Uses useCart() for all derived values.
 * Shows shipping as "Gratis" when subtotal meets threshold,
 * otherwise "Calculado no checkout".
 */

import { useCart } from '@/components/cart/cart-provider'
import { freeShippingRemaining } from '@/lib/cart/utils'
import { formatBRL } from '@/lib/utils'

export function CartTotals() {
  const { subtotal, total, state } = useCart()
  const isFreeShipping = freeShippingRemaining(subtotal) === 0

  return (
    <div className="space-y-2 text-sm">
      {/* Subtotal */}
      <div className="flex justify-between text-green-700">
        <span>Subtotal</span>
        <span>{formatBRL(subtotal)}</span>
      </div>

      {/* Coupon discount (only when applied) */}
      {state.couponCode && state.couponDiscount > 0 && (
        <div className="flex justify-between text-green-600">
          <span>Desconto cupão</span>
          <span className="text-green-600">-{formatBRL(state.couponDiscount)}</span>
        </div>
      )}

      {/* Shipping */}
      <div className="flex justify-between text-green-700">
        <span>Portes de envio</span>
        <span className={isFreeShipping ? 'font-semibold text-green-600' : ''}>
          {isFreeShipping ? 'Grátis' : 'Calculado no checkout'}
        </span>
      </div>

      {/* Divider */}
      <div className="border-t border-green-100 pt-2 mt-2" />

      {/* Total */}
      <div className="flex justify-between text-green-900 font-bold text-base">
        <span>Total</span>
        <span>{formatBRL(total)}</span>
      </div>
    </div>
  )
}
