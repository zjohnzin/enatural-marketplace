'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/#purchase-path', label: 'Compra Rapida' },
  { href: '/#produtos', label: 'Mais Vendidos' },
  { href: '/#kits', label: 'Kits' },
  { href: '/#faq', label: 'Ajuda' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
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
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="GE Naturais - Pagina Inicial"
          >
            <div className="relative w-10 h-10 lg:w-11 lg:h-11 overflow-hidden rounded-[--radius-sm] transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/ge-naturais-logo.webp"
                alt="GE Naturais"
                fill
                className="object-contain"
                priority
                sizes="44px"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg lg:text-xl text-green-900 tracking-tight leading-tight">
                GE Naturais
              </span>
              <span className="text-[10px] lg:text-xs text-green-600 font-medium tracking-wide leading-none">
                Suplementos Naturais
              </span>
            </div>
          </Link>

          {/* Desktop Search */}
          <form
            className="hidden lg:flex items-center flex-1 max-w-md mx-6"
            role="search"
            action="#produtos"
            method="get"
          >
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
                name="q"
                autoComplete="off"
                inputMode="search"
                spellCheck="false"
                placeholder="Buscar suplementos, vitaminas, proteinas..."
                aria-label="Buscar produtos"
                className="w-full h-10 pl-10 pr-4 rounded-full border border-green-200 bg-white/90 text-sm text-green-900 placeholder:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all duration-300 hover:border-green-300"
              />
            </div>
          </form>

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
                className="px-3 py-2 text-sm font-medium text-green-800 hover:text-green-600 rounded-[--radius-sm] hover:bg-green-50/80 transition-all duration-200 relative whitespace-nowrap"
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
            <Link
              href="/cart"
              aria-label="Carrinho de compras"
              className="relative flex items-center justify-center w-10 h-10 rounded-full text-green-700 hover:bg-green-50 hover:text-green-600 transition-all duration-200"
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
              <span
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-[scaleIn_0.3s_ease-out]"
                aria-live="polite"
              >
                0
              </span>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-0.5">
            <button
              type="button"
              aria-label="Buscar produtos"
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
            <Link
              href="/cart"
              aria-label="Carrinho de compras"
              className="relative flex items-center justify-center w-11 h-11 rounded-full text-green-700 hover:bg-green-50 transition-colors duration-200"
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
              <span
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                aria-live="polite"
              >
                0
              </span>
            </Link>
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
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8 overflow-hidden rounded-[--radius-sm]">
              <Image
                src="/images/ge-naturais-logo.webp"
                alt="GE Naturais"
                fill
                className="object-contain"
                sizes="32px"
              />
            </div>
            <span className="font-display text-lg text-green-900">GE Naturais</span>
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
    </header>
  )
}
