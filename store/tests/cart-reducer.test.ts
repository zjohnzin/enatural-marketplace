/**
 * Cart Reducer & Utils - Unit Tests
 *
 * Tests: cartReducer (ADD, REMOVE, UPDATE, COUPON, CLEAR, HYDRATE)
 *        + utility functions (subtotal, itemCount, freeShipping, checkoutUrl)
 *
 * Run: cd store && npx tsx --test tests/cart-reducer.test.ts
 */

import { describe, it } from 'node:test'
import assert from 'node:assert/strict'

import { cartReducer, initialCartState } from '../src/lib/cart/reducer'
import {
  calculateSubtotal,
  calculateItemCount,
  freeShippingRemaining,
  buildYampiCheckoutUrl,
  FREE_SHIPPING_THRESHOLD,
} from '../src/lib/cart/utils'
import type { CartItem, CartState } from '../src/lib/cart/types'

// ─── Test Fixtures ───────────────────────────────────────────────

const sampleItem: CartItem = {
  productId: 1,
  skuId: 100,
  name: 'Morosil Laranja Moro 500mg',
  slug: 'morosil-laranja-moro-500mg',
  image: '/images/products/product-morosil-laranja-moro.webp',
  quantity: 1,
  kitSize: 1,
  priceSale: 197,
  priceDiscount: 147,
}

const secondItem: CartItem = {
  productId: 4,
  skuId: 400,
  name: 'Tribulus Terrestris 1000mg',
  slug: 'tribulus-terrestris-1000mg',
  image: '/images/products/product-tribulus-terrestris.webp',
  quantity: 1,
  kitSize: 1,
  priceSale: 197,
  priceDiscount: 157,
}

// ─── cartReducer Tests ──────────────────────────────────────────

describe('cartReducer', () => {
  it('ADD_ITEM: adds new item to empty cart', () => {
    const result = cartReducer(initialCartState, {
      type: 'ADD_ITEM',
      payload: sampleItem,
    })
    assert.equal(result.items.length, 1)
    assert.equal(result.items[0].skuId, 100)
    assert.equal(result.items[0].name, 'Morosil Laranja Moro 500mg')
    assert.equal(result.items[0].quantity, 1)
  })

  it('ADD_ITEM: increments quantity when same skuId already in cart', () => {
    const stateWithItem: CartState = {
      items: [{ ...sampleItem, quantity: 2 }],
      couponCode: null,
      couponDiscount: 0,
    }
    const result = cartReducer(stateWithItem, {
      type: 'ADD_ITEM',
      payload: { ...sampleItem, quantity: 3 },
    })
    assert.equal(result.items.length, 1)
    assert.equal(result.items[0].quantity, 5) // 2 + 3
  })

  it('ADD_ITEM: adds different item without affecting existing', () => {
    const stateWithItem: CartState = {
      items: [sampleItem],
      couponCode: null,
      couponDiscount: 0,
    }
    const result = cartReducer(stateWithItem, {
      type: 'ADD_ITEM',
      payload: secondItem,
    })
    assert.equal(result.items.length, 2)
    assert.equal(result.items[0].skuId, 100)
    assert.equal(result.items[1].skuId, 400)
  })

  it('REMOVE_ITEM: removes item by skuId', () => {
    const stateWithItems: CartState = {
      items: [sampleItem, secondItem],
      couponCode: null,
      couponDiscount: 0,
    }
    const result = cartReducer(stateWithItems, {
      type: 'REMOVE_ITEM',
      payload: { skuId: 100 },
    })
    assert.equal(result.items.length, 1)
    assert.equal(result.items[0].skuId, 400)
  })

  it('UPDATE_QUANTITY: updates quantity for matching skuId', () => {
    const stateWithItem: CartState = {
      items: [{ ...sampleItem, quantity: 1 }],
      couponCode: null,
      couponDiscount: 0,
    }
    const result = cartReducer(stateWithItem, {
      type: 'UPDATE_QUANTITY',
      payload: { skuId: 100, quantity: 5 },
    })
    assert.equal(result.items[0].quantity, 5)
  })

  it('UPDATE_QUANTITY: removes item when quantity <= 0', () => {
    const stateWithItem: CartState = {
      items: [sampleItem],
      couponCode: null,
      couponDiscount: 0,
    }
    const result = cartReducer(stateWithItem, {
      type: 'UPDATE_QUANTITY',
      payload: { skuId: 100, quantity: 0 },
    })
    assert.equal(result.items.length, 0)
  })

  it('APPLY_COUPON: sets coupon code and discount', () => {
    const result = cartReducer(initialCartState, {
      type: 'APPLY_COUPON',
      payload: { code: 'BEMVINDO10', discount: 14.7 },
    })
    assert.equal(result.couponCode, 'BEMVINDO10')
    assert.equal(result.couponDiscount, 14.7)
  })

  it('REMOVE_COUPON: resets coupon to null and discount to 0', () => {
    const stateWithCoupon: CartState = {
      items: [],
      couponCode: 'BEMVINDO10',
      couponDiscount: 14.7,
    }
    const result = cartReducer(stateWithCoupon, { type: 'REMOVE_COUPON' })
    assert.equal(result.couponCode, null)
    assert.equal(result.couponDiscount, 0)
  })

  it('CLEAR_CART: returns initialCartState', () => {
    const fullState: CartState = {
      items: [sampleItem, secondItem],
      couponCode: 'TEST',
      couponDiscount: 20,
    }
    const result = cartReducer(fullState, { type: 'CLEAR_CART' })
    assert.deepEqual(result, initialCartState)
  })

  it('HYDRATE: replaces entire state with payload', () => {
    const savedState: CartState = {
      items: [sampleItem],
      couponCode: 'SAVED',
      couponDiscount: 10,
    }
    const result = cartReducer(initialCartState, {
      type: 'HYDRATE',
      payload: savedState,
    })
    assert.deepEqual(result, savedState)
  })
})

// ─── Utility Function Tests ─────────────────────────────────────

describe('calculateSubtotal', () => {
  it('returns 0 for empty items array', () => {
    assert.equal(calculateSubtotal([]), 0)
  })

  it('returns priceDiscount * quantity for single item', () => {
    assert.equal(calculateSubtotal([{ ...sampleItem, quantity: 2 }]), 294) // 147 * 2
  })

  it('sums priceDiscount * quantity for multiple items', () => {
    const items = [
      { ...sampleItem, quantity: 1 },  // 147
      { ...secondItem, quantity: 2 },   // 157 * 2 = 314
    ]
    assert.equal(calculateSubtotal(items), 461)
  })
})

describe('calculateItemCount', () => {
  it('returns 0 for empty items array', () => {
    assert.equal(calculateItemCount([]), 0)
  })

  it('sums all item quantities', () => {
    const items = [
      { ...sampleItem, quantity: 2 },
      { ...secondItem, quantity: 3 },
    ]
    assert.equal(calculateItemCount(items), 5)
  })
})

describe('freeShippingRemaining', () => {
  it('returns full threshold when subtotal is 0', () => {
    assert.equal(freeShippingRemaining(0), FREE_SHIPPING_THRESHOLD)
  })

  it('returns remaining amount when subtotal is below threshold', () => {
    assert.equal(freeShippingRemaining(150), FREE_SHIPPING_THRESHOLD - 150)
  })

  it('returns 0 when subtotal equals threshold', () => {
    assert.equal(freeShippingRemaining(FREE_SHIPPING_THRESHOLD), 0)
  })

  it('returns 0 when subtotal exceeds threshold', () => {
    assert.equal(freeShippingRemaining(FREE_SHIPPING_THRESHOLD + 100), 0)
  })
})

describe('buildYampiCheckoutUrl', () => {
  it('generates URL with item sku_id and quantity params', () => {
    const url = buildYampiCheckoutUrl([sampleItem])
    assert.ok(url.includes('items[0][sku_id]=100'))
    assert.ok(url.includes('items[0][quantity]=1'))
  })

  it('includes multiple items with correct indices', () => {
    const url = buildYampiCheckoutUrl([sampleItem, secondItem])
    assert.ok(url.includes('items[0][sku_id]=100'))
    assert.ok(url.includes('items[1][sku_id]=400'))
  })

  it('includes coupon when provided', () => {
    const url = buildYampiCheckoutUrl([sampleItem], 'BEMVINDO10')
    assert.ok(url.includes('coupon=BEMVINDO10'))
  })

  it('includes UTM params when provided', () => {
    const url = buildYampiCheckoutUrl([sampleItem], undefined, {
      utm_source: 'meta',
      utm_campaign: 'spring2026',
    })
    assert.ok(url.includes('utm_source=meta'))
    assert.ok(url.includes('utm_campaign=spring2026'))
  })

  it('uses ge-natural checkout base URL', () => {
    const url = buildYampiCheckoutUrl([sampleItem])
    assert.ok(url.startsWith('https://ge-natural.checkout.yampi.com.br/cart?'))
  })
})
