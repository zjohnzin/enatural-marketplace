/**
 * Cart type system for eNatural Marketplace
 *
 * CartItem represents one line in the cart (product + kit variant).
 * CartState holds items + coupon info.
 * CartAction is the union of all reducer actions.
 */

export interface CartItem {
  productId: number
  skuId: number
  name: string
  slug: string
  image: string
  quantity: number
  kitSize: 1 | 3 | 5
  priceSale: number      // "De" price (original/full)
  priceDiscount: number  // "Por" price (discounted, total for this kit)
}

export interface CartState {
  items: CartItem[]
  couponCode: string | null
  couponDiscount: number // absolute value in BRL
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: { skuId: number } }
  | { type: 'UPDATE_QUANTITY'; payload: { skuId: number; quantity: number } }
  | { type: 'APPLY_COUPON'; payload: { code: string; discount: number } }
  | { type: 'REMOVE_COUPON' }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartState }
