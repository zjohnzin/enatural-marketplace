'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { formatBRL } from '@/lib/utils'
import { useCart } from '@/components/cart/cart-provider'
import { CartDrawer } from '@/components/cart/cart-drawer'
import { CartToast } from '@/components/cart/cart-toast'
import { FreeShippingBar } from '@/components/cart/free-shipping-bar'
import type { YampiProduct } from '@/lib/yampi'

const navLinks = [
  { href: '/produtos', label: 'Produtos' },
  { href: '/#purchase-path', label: 'Compra Rapida' },
  { href: '/#produtos', label: 'Mais Vendidos' },
  { href: '/#faq', label: 'Ajuda' },
]

// ─── Search Dropdown Component ─────────────────────────────────

function SearchDropdown({
  products,
  query,
  onClose,
}: {
  products: YampiProduct[]
  query: string
  onClose: () => void
}) {
  if (!query.trim() || products.length === 0) return null

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-[--radius-md] shadow-[--shadow-premium] border border-green-100 z-50 overflow-hidden">
      {products.slice(0, 5).map((product) => {
        const firstSku = product.skus?.[0]
        const firstImage = product.images?.[0]
        const price = firstSku?.price_discount ?? firstSku?.price_sale ?? 0

        return (
          <Link
            key={product.id}
            href={`/produto/${product.slug}`}
            className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors duration-150"
            onClick={onClose}
          >
            {firstImage && (
              <div className="w-10 h-10 rounded-[--radius-sm] overflow-hidden bg-cream-dark shrink-0">
                <Image
                  src={firstImage.url}
                  alt={product.name}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-green-900 truncate">
                {product.name}
              </p>
              <p className="text-sm font-bold text-green-700">
                {formatBRL(price)}
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}

// ─── Cart Badge Component ──────────────────────────────────────

function CartBadge({ className, onClick }: { className?: string; onClick: () => void }) {
  const { itemCount, isHydrated } = useCart()
  const [pulse, setPulse] = useState(false)
  const prevCount = useRef(itemCount)

  useEffect(() => {
    if (isHydrated && itemCount !== prevCount.current && itemCount > 0) {
      setPulse(true)
      const timer = setTimeout(() => setPulse(false), 600)
      prevCount.current = itemCount
      return () => clearTimeout(timer)
    }
    prevCount.current = itemCount
  }, [itemCount, isHydrated])

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Carrinho de compras${isHydrated && itemCount > 0 ? `, ${itemCount} ${itemCount === 1 ? 'item' : 'itens'}` : ''}`}
      className={cn(
        'relative flex items-center justify-center w-10 h-10 rounded-full text-green-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200',
        className
      )}
    >
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
      {isHydrated && itemCount > 0 && (
        <span
          className={cn(
            'absolute -top-0.5 -right-0.5 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center',
            pulse && 'animate-[scaleIn_0.3s_ease-out]'
          )}
          suppressHydrationWarning
          aria-live="polite"
        >
          {itemCount}
        </span>
      )}
    </button>
  )
}

// ─── Header Component ──────────────────────────────────────────

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<YampiProduct[]>([])
  const [allProducts, setAllProducts] = useState<YampiProduct[]>([])
  const [showSearch, setShowSearch] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const mobileSearchRef = useRef<HTMLDivElement>(null)

  // Watch for item count changes to trigger toast + auto-open drawer
  const { itemCount, isHydrated } = useCart()
  const prevItemCount = useRef(itemCount)
  const isFirstHydration = useRef(true)

  useEffect(() => {
    // Skip initial hydration (don't trigger toast on page load)
    if (!isHydrated) return
    if (isFirstHydration.current) {
      isFirstHydration.current = false
      prevItemCount.current = itemCount
      return
    }

    // Only trigger when item count increases (item added)
    if (itemCount > prevItemCount.current) {
      setToastVisible(true)
      // Auto-open drawer after 300ms delay
      const timer = setTimeout(() => setDrawerOpen(true), 300)
      prevItemCount.current = itemCount
      return () => clearTimeout(timer)
    }
    prevItemCount.current = itemCount
  }, [itemCount, isHydrated])

  const openDrawer = useCallback(() => setDrawerOpen(true), [])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fetch products on mount for search
  useEffect(() => {
    fetch('/api/yampi/products')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setAllProducts(data.data)
      })
      .catch(() => {
        // Silently fail -- search won't work but header still renders
      })
  }, [])

  // Filter products by search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }
    const q = searchQuery.toLowerCase()
    const filtered = allProducts.filter((p) =>
      p.name.toLowerCase().includes(q)
    )
    setSearchResults(filtered)
  }, [searchQuery, allProducts])

  // Close search on click outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(e.target as Node) &&
        mobileSearchRef.current &&
        !mobileSearchRef.current.contains(e.target as Node)
      ) {
        setSearchQuery('')
        setShowSearch(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Close search on Escape
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSearchQuery('')
        setShowSearch(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [])

  const closeMenu = useCallback(() => setMobileMenuOpen(false), [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-cream/95 backdrop-blur-lg shadow-[--shadow-header]'
          : 'bg-cream/80 backdrop-blur-md'
      )}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[88px] lg:h-[116px] gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group transition-transform duration-300 hover:scale-[1.03]"
            aria-label="GE Naturais - Pagina Inicial"
          >
            <Image
              src="/images/ge-naturais-logo-header-cropped.png"
              alt="GE Naturais"
              width={584}
              height={417}
              className="h-[52px] lg:h-[80px] w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Search */}
          <div ref={searchRef} className="hidden lg:flex items-center flex-1 max-w-md mx-6 relative">
            <div className="relative w-full group">
              <svg
                className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400 pointer-events-none transition-colors duration-200 group-focus-within:text-green-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="search"
                autoComplete="off"
                inputMode="search"
                spellCheck="false"
                placeholder="Buscar suplementos, vitaminas, proteinas..."
                aria-label="Buscar produtos"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-full border border-green-200 bg-white/90 text-sm text-green-900 placeholder:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-300 hover:border-green-300"
              />
            </div>
            <SearchDropdown
              products={searchResults}
              query={searchQuery}
              onClose={() => setSearchQuery('')}
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            role="navigation"
            aria-label="Menu principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 text-[15px] font-medium text-green-800 hover:text-green-600 rounded-[--radius-sm] hover:bg-green-50/80 transition-all duration-200 relative whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-0.5 ml-2">
            <button
              type="button"
              aria-label="Favoritos"
              className="flex items-center justify-center w-10 h-10 rounded-full text-green-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Minha conta"
              className="flex items-center justify-center w-10 h-10 rounded-full text-green-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            <CartBadge onClick={openDrawer} />
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-0.5">
            <button
              type="button"
              aria-label="Buscar produtos"
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center justify-center w-11 h-11 rounded-full text-green-700 hover:bg-green-50 transition-colors duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <CartBadge className="w-11 h-11" onClick={openDrawer} />
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="flex items-center justify-center w-11 h-11 rounded-full text-green-700 hover:bg-green-50 transition-colors duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="relative w-5 h-5 flex flex-col items-center justify-center">
                <span
                  className={cn(
                    'absolute h-0.5 w-5 bg-current transition-all duration-300 rounded-full',
                    mobileMenuOpen
                      ? 'rotate-45 translate-y-0'
                      : '-translate-y-1.5'
                  )}
                />
                <span
                  className={cn(
                    'absolute h-0.5 w-5 bg-current transition-all duration-300 rounded-full',
                    mobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
                  )}
                />
                <span
                  className={cn(
                    'absolute h-0.5 w-5 bg-current transition-all duration-300 rounded-full',
                    mobileMenuOpen
                      ? '-rotate-45 translate-y-0'
                      : 'translate-y-1.5'
                  )}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar (slides down below header) */}
        <div
          ref={mobileSearchRef}
          className={cn(
            'lg:hidden overflow-hidden transition-all duration-300 relative',
            showSearch ? 'max-h-20 pb-4' : 'max-h-0'
          )}
        >
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-green-400 pointer-events-none"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              autoComplete="off"
              inputMode="search"
              spellCheck="false"
              placeholder="Buscar produtos..."
              aria-label="Buscar produtos"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-full border border-green-200 bg-white/90 text-sm text-green-900 placeholder:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
            />
          </div>
          <SearchDropdown
            products={searchResults}
            query={searchQuery}
            onClose={() => {
              setSearchQuery('')
              setShowSearch(false)
            }}
          />
        </div>
      </div>

      {/* Mobile Menu - Slide-out Panel */}
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-green-900/30 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden',
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className={cn(
          'fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-cream z-50 shadow-2xl transition-transform duration-300 ease-in-out lg:hidden',
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-green-100">
          <div className="flex items-center">
            <Image
              src="/images/ge-naturais-logo-header-cropped.png"
              alt="GE Naturais"
              width={584}
              height={417}
              className="h-[44px] w-auto object-contain"
            />
          </div>
          <button
            type="button"
            aria-label="Fechar menu"
            className="flex items-center justify-center w-11 h-11 rounded-full text-green-700 hover:bg-green-50 transition-colors duration-200"
            onClick={closeMenu}
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav
          className="px-5 py-5"
          role="navigation"
          aria-label="Menu mobile"
        >
          <div className="flex flex-col gap-0.5">
            {navLinks.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center h-12 px-4 rounded-[--radius-md] text-sm font-medium text-green-800 hover:bg-green-50 hover:text-green-600 transition-all duration-200',
                  mobileMenuOpen && 'animate-[fadeInUp_0.3s_ease-out_both]'
                )}
                style={{ animationDelay: `${i * 50 + 100}ms` }}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-5 pt-5 border-t border-green-100 flex flex-col gap-0.5">
            <button
              type="button"
              className="flex items-center gap-3 h-12 px-4 rounded-[--radius-md] text-sm font-medium text-green-800 hover:bg-green-50 hover:text-green-600 transition-colors duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
              </svg>
              Favoritos
            </button>
            <button
              type="button"
              className="flex items-center gap-3 h-12 px-4 rounded-[--radius-md] text-sm font-medium text-green-800 hover:bg-green-50 hover:text-green-600 transition-colors duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              Minha Conta
            </button>
          </div>

          {/* Mobile CTA */}
          <div className="mt-6 pt-5 border-t border-green-100">
            <a
              href="https://wa.me/5561982306759"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full h-12 px-6 rounded-[--radius-md] bg-green-700 text-white text-sm font-medium hover:bg-green-800 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Fale Conosco
            </a>
          </div>
        </nav>
      </div>

      {/* Cart Drawer (mini cart) */}
      <CartDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />

      {/* Toast notification on add to cart */}
      <CartToast visible={toastVisible} onDismiss={() => setToastVisible(false)} />

      {/* Free shipping banner (top of page, only when cart has items) */}
      <FreeShippingBar variant="banner" />
    </header>
  )
}
