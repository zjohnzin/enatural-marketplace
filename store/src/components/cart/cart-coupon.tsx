'use client'

/**
 * CartCoupon -- Collapsible coupon input with validation.
 *
 * Collapsed: "Tem cupão?" link
 * Expanded: Input + "Aplicar" button
 * When coupon applied: Shows code + "Remover" link
 *
 * Validates via POST /api/yampi/coupon/validate
 */

import { useState } from 'react'
import { useCart } from '@/components/cart/cart-provider'

interface CartCouponProps {
  /** Start expanded (used on full cart page) */
  defaultExpanded?: boolean
}

export function CartCoupon({ defaultExpanded = false }: CartCouponProps) {
  const { state, dispatch, subtotal } = useCart()
  const [expanded, setExpanded] = useState(defaultExpanded)
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const hasCoupon = !!state.couponCode

  const handleApply = async () => {
    const trimmed = code.trim().toUpperCase()
    if (!trimmed) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/yampi/coupon/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: trimmed }),
      })

      const data = await res.json()

      if (data.valid) {
        // Calculate actual discount amount
        const discount =
          data.type === 'percentage'
            ? subtotal * (data.discount / 100)
            : data.discount

        dispatch({
          type: 'APPLY_COUPON',
          payload: { code: trimmed, discount },
        })
        setCode('')
        setError('')
      } else {
        setError(data.error || 'Cupão inválido')
      }
    } catch {
      setError('Erro ao validar cupão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = () => {
    dispatch({ type: 'REMOVE_COUPON' })
    setCode('')
    setError('')
  }

  // Coupon already applied -- show applied state
  if (hasCoupon) {
    return (
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M20 6L9 17l-5-5" />
          </svg>
          <span className="text-sm font-medium text-green-700">
            Cupão: <strong>{state.couponCode}</strong>
          </span>
        </div>
        <button
          type="button"
          onClick={handleRemove}
          className="text-sm text-red-500 hover:text-red-700 underline transition-colors duration-150"
        >
          Remover
        </button>
      </div>
    )
  }

  // Collapsed state
  if (!expanded) {
    return (
      <button
        type="button"
        onClick={() => setExpanded(true)}
        className="text-sm text-green-600 hover:text-green-700 underline transition-colors duration-150 py-1"
      >
        Tem cupão?
      </button>
    )
  }

  // Expanded input state
  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleApply()
          }}
          placeholder="Introduza o seu cupão"
          aria-label="Código do cupão"
          className="flex-1 h-10 px-3 text-sm border border-green-200 rounded-[--radius-sm] bg-white text-green-900 placeholder:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-200"
          disabled={loading}
        />
        <button
          type="button"
          onClick={handleApply}
          disabled={loading || !code.trim()}
          className="h-10 px-4 text-sm font-medium bg-green-700 text-white rounded-[--radius-sm] hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 whitespace-nowrap"
        >
          {loading ? 'A validar...' : 'Aplicar'}
        </button>
      </div>
      {error && (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
