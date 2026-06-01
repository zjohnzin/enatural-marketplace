'use client'

/**
 * useCheckoutRedirect -- Hook that handles Yampi checkout redirect.
 *
 * Reads cart items, coupon, and UTM params from sessionStorage.
 * In mock mode (YAMPI_USE_MOCKS=true), shows an alert instead of redirecting.
 * In real mode, redirects via window.location.href.
 */

import { useCallback, useState } from 'react'
import { useCart } from '@/components/cart/cart-provider'
import { buildYampiCheckoutUrl } from '@/lib/cart/utils'

interface CheckoutRedirectResult {
  handleCheckout: () => void
  isRedirecting: boolean
}

export function useCheckoutRedirect(): CheckoutRedirectResult {
  const { state } = useCart()
  const [isRedirecting, setIsRedirecting] = useState(false)

  const handleCheckout = useCallback(() => {
    if (state.items.length === 0) return
    setIsRedirecting(true)

    // Read UTM params from sessionStorage
    let utmParams: Record<string, string> | undefined
    try {
      const stored = sessionStorage.getItem('utm_params')
      if (stored) utmParams = JSON.parse(stored)
    } catch {
      // No UTM params available
    }

    const coupon = state.couponCode || undefined
    const checkoutUrl = buildYampiCheckoutUrl(state.items, coupon, utmParams)

    // Mock mode check: env vars prefixed with NEXT_PUBLIC_ are available client-side
    const isMock = process.env.NEXT_PUBLIC_YAMPI_USE_MOCKS !== 'false'

    if (isMock) {
      // In mock mode, show the URL instead of redirecting
      alert(`[Mock] A redirecionar para o checkout:\n${checkoutUrl}`)
      setIsRedirecting(false)
      return
    }

    // Real mode: redirect to Yampi checkout
    window.location.href = checkoutUrl
  }, [state.items, state.couponCode])

  return { handleCheckout, isRedirecting }
}
