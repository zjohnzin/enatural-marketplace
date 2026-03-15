/**
 * Cart reducer -- pure state transitions for the cart.
 *
 * Handles: ADD_ITEM, REMOVE_ITEM, UPDATE_QUANTITY,
 *          APPLY_COUPON, REMOVE_COUPON, CLEAR_CART, HYDRATE
 */

import type { CartState, CartAction } from './types'

export const initialCartState: CartState = {
  items: [],
  couponCode: null,
  couponDiscount: 0,
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(
        (i) => i.skuId === action.payload.skuId
      )
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.skuId === action.payload.skuId
              ? { ...i, quantity: i.quantity + action.payload.quantity }
              : i
          ),
        }
      }
      return { ...state, items: [...state.items, action.payload] }
    }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((i) => i.skuId !== action.payload.skuId),
      }

    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        // quantity <= 0 removes the item
        return {
          ...state,
          items: state.items.filter(
            (i) => i.skuId !== action.payload.skuId
          ),
        }
      }
      return {
        ...state,
        items: state.items.map((i) =>
          i.skuId === action.payload.skuId
            ? { ...i, quantity: action.payload.quantity }
            : i
        ),
      }
    }

    case 'APPLY_COUPON':
      return {
        ...state,
        couponCode: action.payload.code,
        couponDiscount: action.payload.discount,
      }

    case 'REMOVE_COUPON':
      return {
        ...state,
        couponCode: null,
        couponDiscount: 0,
      }

    case 'CLEAR_CART':
      return { ...initialCartState }

    case 'HYDRATE':
      return action.payload

    default:
      return state
  }
}
