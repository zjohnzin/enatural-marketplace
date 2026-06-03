'use client'

/**
 * CartItem -- Single row in the cart list.
 *
 * Shows: product image, name, kit label, price,
 *        quantity controls (+/-), and remove button.
 * All touch targets >= 44x44px per accessibility requirements.
 */

import Image from 'next/image'
import { useCart } from '@/components/cart/cart-provider'
import { formatEUR } from '@/lib/utils'
import type { CartItem as CartItemType } from '@/lib/cart/types'

interface CartItemProps {
  item: CartItemType
}

const kitLabels: Record<number, string> = {
  1: '1 Pote',
  3: '3 Potes',
  5: '5 Potes',
}

export function CartItemRow({ item }: CartItemProps) {
  const { dispatch } = useCart()

  const handleIncrement = () => {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { skuId: item.skuId, quantity: item.quantity + 1 },
    })
  }

  const handleDecrement = () => {
    if (item.quantity <= 1) return
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { skuId: item.skuId, quantity: item.quantity - 1 },
    })
  }

  const handleRemove = () => {
    dispatch({ type: 'REMOVE_ITEM', payload: { skuId: item.skuId } })
  }

  return (
    <div className="flex items-start gap-3 py-4 border-b border-green-100 last:border-b-0">
      {/* Product image */}
      <div className="w-16 h-16 rounded-[--radius-sm] overflow-hidden bg-cream-dark shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          width={64}
          height={64}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-green-900 truncate leading-tight">
          {item.name}
        </p>
        <p className="text-xs text-green-600 mt-0.5">
          {kitLabels[item.kitSize] || `${item.kitSize} Potes`}
        </p>
        <p className="text-sm font-bold text-green-800 mt-1">
          {formatEUR(item.priceDiscount)}
        </p>

        {/* Quantity controls + Remove */}
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center border border-green-200 rounded-[--radius-sm]">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
              className="flex items-center justify-center w-8 h-8 text-green-700 hover:bg-green-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 min-w-[44px] min-h-[44px]"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14" />
              </svg>
            </button>
            <span className="w-8 text-center text-sm font-medium text-green-900 select-none">
              {item.quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              onClick={handleIncrement}
              className="flex items-center justify-center w-8 h-8 text-green-700 hover:bg-green-50 transition-colors duration-150 min-w-[44px] min-h-[44px]"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>

          {/* Remove button */}
          <button
            type="button"
            aria-label={`Remover ${item.name} do carrinho`}
            onClick={handleRemove}
            className="flex items-center justify-center w-8 h-8 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-[--radius-sm] transition-colors duration-150 min-w-[44px] min-h-[44px]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              <path d="M10 11v6M14 11v6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
