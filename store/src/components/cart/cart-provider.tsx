'use client'

/**
 * CartProvider -- Central cart state management via React Context.
 *
 * Wraps the app in layout.tsx. Any client component can access cart
 * state via the useCart() hook.
 *
 * - useReducer(cartReducer, initialCartState) for state transitions
 * - Hydrate from localStorage on mount (key: 'ge-naturais-cart')
 * - Save to localStorage on every state change (after hydration)
 * - Exposes: state, dispatch, itemCount, subtotal, total, isHydrated
 */

import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useState,
  useMemo,
  type ReactNode,
} from 'react'

import { cartReducer, initialCartState } from '@/lib/cart/reducer'
import { calculateSubtotal, calculateItemCount } from '@/lib/cart/utils'
import type { CartState, CartAction } from '@/lib/cart/types'

// ─── Context Shape ──────────────────────────────────────────────

interface CartContextValue {
  state: CartState
  dispatch: React.Dispatch<CartAction>
  itemCount: number
  subtotal: number
  total: number
  isHydrated: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

const CART_STORAGE_KEY = 'ge-naturais-cart'

// ─── Provider Component ─────────────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialCartState)
  const [isHydrated, setIsHydrated] = useState(false)

  // 1. Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY)
      if (stored) {
        const parsed: CartState = JSON.parse(stored)
        // Basic validation: ensure items array exists
        if (parsed && Array.isArray(parsed.items)) {
          dispatch({ type: 'HYDRATE', payload: parsed })
        }
      }
    } catch {
      // Corrupted localStorage -- start fresh
    }
    setIsHydrated(true)
  }, [])

  // 2. Persist to localStorage on every state change (only after hydration)
  useEffect(() => {
    if (!isHydrated) return
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // localStorage full or unavailable -- silently ignore
    }
  }, [state, isHydrated])

  // 3. Derived values (memoized)
  const subtotal = useMemo(
    () => calculateSubtotal(state.items),
    [state.items]
  )

  const itemCount = useMemo(
    () => calculateItemCount(state.items),
    [state.items]
  )

  const total = useMemo(
    () => Math.max(0, subtotal - state.couponDiscount),
    [subtotal, state.couponDiscount]
  )

  const value = useMemo<CartContextValue>(
    () => ({
      state,
      dispatch,
      itemCount,
      subtotal,
      total,
      isHydrated,
    }),
    [state, dispatch, itemCount, subtotal, total, isHydrated]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// ─── Hook ───────────────────────────────────────────────────────

export function useCart(): CartContextValue {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a <CartProvider>')
  }
  return context
}
