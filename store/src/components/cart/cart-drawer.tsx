'use client'

/**
 * CartDrawer -- Slide-in mini cart from the right edge.
 *
 * Full viewport height, overlay dims the page.
 * Contains: free shipping bar, scrollable item list, coupon,
 * totals, and checkout button.
 *
 * Empty state shows a shopping bag icon + "Ver Produtos" link.
 * Locks body scroll when open.
 */

import { useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '@/components/cart/cart-provider'
import { CartItemRow } from '@/components/cart/cart-item'
import { CartTotals } from '@/components/cart/cart-totals'
import { CartCoupon } from '@/components/cart/cart-coupon'
import { FreeShippingBar } from '@/components/cart/free-shipping-bar'
import { useCheckoutRedirect } from '@/components/cart/checkout-redirect'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { state, itemCount } = useCart()
  const { handleCheckout, isRedirecting } = useCheckoutRedirect()

  const isEmpty = state.items.length === 0

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [isOpen])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  return (
    <>
      {/* Background overlay */}
      <div
        className={`
          fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras"
        className={`
          fixed top-0 right-0 z-[60]
          w-full sm:w-[420px] h-[100dvh] bg-cream
          shadow-[-8px_0_24px_rgba(0,0,0,0.12)]
          transition-transform duration-300 ease-in-out
          flex flex-col
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-green-100 shrink-0">
          <h2 className="text-lg font-display font-semibold text-green-900">
            O Seu Carrinho
            {itemCount > 0 && (
              <span className="ml-2 text-sm font-body font-normal text-green-600">
                ({itemCount} {itemCount === 1 ? 'item' : 'itens'})
              </span>
            )}
          </h2>
          <button
            type="button"
            aria-label="Fechar carrinho"
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-full text-green-700 hover:bg-green-50 transition-colors duration-200"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {isEmpty ? (
          /* ─── Empty State ────────────────────────────── */
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            {/* Large ShoppingBag icon */}
            <div className="w-20 h-20 mb-4 text-green-200">
              <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </div>
            <h3 className="text-lg font-display font-semibold text-green-900 mb-2">
              O seu carrinho está vazio
            </h3>
            <p className="text-sm text-green-600 mb-6">
              Descubra os nossos produtos naturais e comece a cuidar da sua saúde.
            </p>
            <Link
              href="/produtos"
              onClick={onClose}
              className="inline-flex items-center justify-center h-12 px-8 bg-green-700 text-white text-sm font-medium rounded-[--radius-md] hover:bg-green-800 transition-colors duration-200"
            >
              Ver Produtos
            </Link>
          </div>
        ) : (
          /* ─── Cart Content ───────────────────────────── */
          <>
            {/* Free Shipping Bar */}
            <div className="px-5 pt-4 shrink-0">
              <FreeShippingBar variant="drawer" />
            </div>

            {/* Scrollable items list */}
            <div className="flex-1 overflow-y-auto px-5 scrollbar-none">
              {state.items.map((item) => (
                <CartItemRow key={item.skuId} item={item} />
              ))}
            </div>

            {/* Bottom section: Coupon + Totals + Checkout */}
            <div className="border-t border-green-100 px-5 py-4 space-y-4 shrink-0 bg-cream">
              <CartCoupon />
              <CartTotals />

              {/* Checkout button */}
              <button
                type="button"
                onClick={handleCheckout}
                disabled={isRedirecting}
                className="w-full h-12 bg-green-700 text-white text-sm font-semibold rounded-[--radius-md] hover:bg-green-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isRedirecting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    A redirecionar...
                  </>
                ) : (
                  'Finalizar Compra'
                )}
              </button>

              {/* Continue shopping */}
              <button
                type="button"
                onClick={onClose}
                className="w-full text-center text-sm text-green-600 hover:text-green-700 underline transition-colors duration-150 py-1"
              >
                Continuar a comprar
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
