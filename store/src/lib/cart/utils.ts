/**
 * Cart utility functions -- pure, stateless helpers.
 *
 * - calculateSubtotal: sum of (priceDiscount * quantity) for all items
 * - calculateItemCount: sum of all item quantities
 * - freeShippingRemaining: how much more to reach free shipping
 * - buildYampiCheckoutUrl: URL builder for Yampi checkout redirect
 */

import type { CartItem } from './types'

/**
 * Free shipping threshold in BRL (the underlying prices are in BRL; the UI
 * converts to EUR via formatEUR). 150 BRL = €25 at the current rate.
 * Reads from NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD env var, defaults to 150.
 */
export const FREE_SHIPPING_THRESHOLD: number =
  typeof process !== 'undefined' &&
  process.env?.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD
    ? Number(process.env.NEXT_PUBLIC_FREE_SHIPPING_THRESHOLD)
    : 150

/**
 * Sum of (priceDiscount * quantity) for all items.
 */
export function calculateSubtotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + item.priceDiscount * item.quantity,
    0
  )
}

/**
 * Sum of all item quantities.
 */
export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

/**
 * How much more the customer needs to spend for free shipping.
 * Returns 0 when subtotal >= threshold.
 */
export function freeShippingRemaining(subtotal: number): number {
  return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
}

/**
 * Build the Yampi checkout redirect URL.
 *
 * Format: https://ge-natural.checkout.yampi.com.br/cart?
 *   items[0][sku_id]=X&items[0][quantity]=Y&...
 *   &coupon=CODE
 *   &utm_source=...&utm_campaign=...
 */
export function buildYampiCheckoutUrl(
  items: CartItem[],
  coupon?: string,
  utmParams?: Record<string, string>
): string {
  const base = 'https://ge-natural.checkout.yampi.com.br/cart'
  const parts: string[] = []

  // Build item params with literal brackets (PHP-style array notation, no encoding)
  items.forEach((item, index) => {
    parts.push(`items[${index}][sku_id]=${item.skuId}`)
    parts.push(`items[${index}][quantity]=${item.quantity}`)
  })

  if (coupon) {
    parts.push(`coupon=${encodeURIComponent(coupon)}`)
  }

  if (utmParams) {
    for (const [key, value] of Object.entries(utmParams)) {
      parts.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    }
  }

  return `${base}?${parts.join('&')}`
}
