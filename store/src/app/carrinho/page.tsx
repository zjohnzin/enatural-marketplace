'use client'

/**
 * /carrinho -- Full Cart Page
 *
 * Two-column layout on desktop: items list (8/12) + order summary sidebar (4/12).
 * Mobile: single column, items list + summary below.
 *
 * Includes: coupon management, free shipping bar, recommended products,
 *           and empty state with "Ver Produtos" link.
 */

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/components/cart/cart-provider'
import { CartCoupon } from '@/components/cart/cart-coupon'
import { CartTotals } from '@/components/cart/cart-totals'
import { FreeShippingBar } from '@/components/cart/free-shipping-bar'
import { useCheckoutRedirect } from '@/components/cart/checkout-redirect'
import { ProductCard } from '@/components/product/product-card'
import { formatBRL } from '@/lib/utils'
import type { YampiProduct } from '@/lib/yampi'

// ─── Cart Item (larger display for full page) ─────────────────────

const kitLabels: Record<number, string> = {
  1: '1 Pote',
  3: '3 Potes',
  5: '5 Potes',
}

function CartPageItem({
  item,
}: {
  item: import('@/lib/cart/types').CartItem
}) {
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
    <div className="flex items-start gap-4 py-5 border-b border-green-100 last:border-b-0">
      {/* Product image (larger for full page) */}
      <Link
        href={`/produto/${item.slug}`}
        className="w-24 h-24 rounded-[--radius-md] overflow-hidden bg-cream-dark shrink-0 hover:opacity-90 transition-opacity"
      >
        <Image
          src={item.image}
          alt={item.name}
          width={96}
          height={96}
          className="w-full h-full object-cover"
        />
      </Link>

      {/* Product info */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/produto/${item.slug}`}
          className="text-base font-medium text-green-900 hover:text-green-700 transition-colors duration-150 line-clamp-2"
        >
          {item.name}
        </Link>
        <p className="text-sm text-green-600 mt-1">
          {kitLabels[item.kitSize] || `${item.kitSize} Potes`}
        </p>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity controls */}
          <div className="flex items-center border border-green-200 rounded-[--radius-sm]">
            <button
              type="button"
              aria-label="Diminuir quantidade"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
              className="flex items-center justify-center w-10 h-10 text-green-700 hover:bg-green-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14" />
              </svg>
            </button>
            <span className="w-10 text-center text-sm font-medium text-green-900 select-none">
              {item.quantity}
            </span>
            <button
              type="button"
              aria-label="Aumentar quantidade"
              onClick={handleIncrement}
              className="flex items-center justify-center w-10 h-10 text-green-700 hover:bg-green-50 transition-colors duration-150"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
          </div>

          {/* Price + Remove */}
          <div className="flex items-center gap-4">
            <p className="text-base font-bold text-green-800">
              {formatBRL(item.priceDiscount * item.quantity)}
            </p>
            <button
              type="button"
              aria-label={`Remover ${item.name} do carrinho`}
              onClick={handleRemove}
              className="flex items-center justify-center w-10 h-10 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-[--radius-sm] transition-colors duration-150"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                <path d="M10 11v6M14 11v6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Main Cart Page ───────────────────────────────────────────────

export default function CarrinhoPage() {
  const { state, itemCount } = useCart()
  const { handleCheckout, isRedirecting } = useCheckoutRedirect()
  const [recommended, setRecommended] = useState<YampiProduct[]>([])

  const isEmpty = state.items.length === 0

  // Fetch recommended products (different category from items in cart)
  useEffect(() => {
    fetch('/api/yampi/products?limit=20')
      .then((res) => res.json())
      .then((data) => {
        if (!data?.data) return
        const allProducts: YampiProduct[] = data.data

        // Get category IDs from cart items (approximate: use product categories)
        // Since cart items don't carry category, show a random selection
        // Shuffle and take 4 products not in cart
        const cartSkuIds = new Set(state.items.map((i) => i.skuId))
        const filtered = allProducts.filter(
          (p) => !p.skus?.some((sku) => cartSkuIds.has(sku.id))
        )

        // Shuffle and pick 4
        const shuffled = filtered.sort(() => 0.5 - Math.random())
        setRecommended(shuffled.slice(0, 4))
      })
      .catch(() => {
        // Silently fail -- recommended products are optional
      })
  }, [state.items])

  // ─── Empty State ──────────────────────────────────────────
  if (isEmpty) {
    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 mb-6 text-green-200">
            <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </div>
          <h1 className="text-2xl font-display font-semibold text-green-900 mb-3">
            Seu carrinho esta vazio
          </h1>
          <p className="text-base text-green-600 mb-8 max-w-md">
            Descubra nossos produtos naturais e comece a cuidar da sua saude hoje mesmo.
          </p>
          <Link
            href="/produtos"
            className="inline-flex items-center justify-center h-12 px-8 bg-green-700 text-white text-sm font-medium rounded-[--radius-md] hover:bg-green-800 transition-colors duration-200"
          >
            Ver Produtos
          </Link>
        </div>

        {/* Show recommended products even on empty cart */}
        {recommended.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-display font-semibold text-green-900 mb-6 text-center">
              Voce tambem vai gostar
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {recommended.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}
      </div>
    )
  }

  // ─── Cart with Items ──────────────────────────────────────
  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 lg:py-12">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-semibold text-green-900">
          Carrinho
        </h1>
        <p className="text-sm text-green-600 mt-1">
          {itemCount} {itemCount === 1 ? 'item' : 'itens'} no seu carrinho
        </p>
      </div>

      {/* Two-column layout */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Left: Cart items (8/12) */}
        <div className="lg:col-span-8">
          {/* Free Shipping Bar */}
          <div className="mb-6">
            <FreeShippingBar variant="drawer" />
          </div>

          {/* Items list */}
          <div className="bg-white rounded-[--radius-lg] p-4 lg:p-6" style={{ boxShadow: 'var(--shadow-card)' }}>
            {state.items.map((item) => (
              <CartPageItem key={item.skuId} item={item} />
            ))}
          </div>
        </div>

        {/* Right: Order summary sidebar (4/12) */}
        <div className="lg:col-span-4 mt-6 lg:mt-0">
          <div
            className="bg-white rounded-[--radius-lg] p-5 lg:p-6 lg:sticky lg:top-32"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <h2 className="text-lg font-display font-semibold text-green-900 mb-4">
              Resumo do Pedido
            </h2>

            {/* Coupon (expanded by default on cart page) */}
            <div className="mb-4 pb-4 border-b border-green-100">
              <CartCoupon defaultExpanded />
            </div>

            {/* Totals */}
            <CartTotals />

            {/* Checkout button */}
            <button
              type="button"
              onClick={handleCheckout}
              disabled={isRedirecting}
              className="w-full h-12 mt-5 bg-green-700 text-white text-sm font-semibold rounded-[--radius-md] hover:bg-green-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center gap-2"
            >
              {isRedirecting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Redirecionando...
                </>
              ) : (
                'Finalizar Compra'
              )}
            </button>

            {/* Continue shopping */}
            <Link
              href="/produtos"
              className="block w-full text-center text-sm text-green-600 hover:text-green-700 underline transition-colors duration-150 mt-3 py-1"
            >
              Continuar Comprando
            </Link>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      {recommended.length > 0 && (
        <section className="mt-12 lg:mt-16">
          <h2 className="text-xl font-display font-semibold text-green-900 mb-6">
            Voce tambem vai gostar
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {recommended.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
