'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/#produtos', label: 'Produtos' },
  { href: '/#categorias', label: 'Categorias' },
  { href: '/#sobre', label: 'Sobre' },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 bg-cream/80 backdrop-blur-md shadow-[--shadow-header] transition-shadow duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0"
          >
            <span className="font-display text-xl lg:text-2xl text-green-900 tracking-tight">
              GE Naturais
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-8"
            role="navigation"
            aria-label="Menu principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-green-800 hover:text-green-600 transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-green-500 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              aria-label="Buscar produtos"
              className="flex items-center justify-center w-10 h-10 rounded-[--radius-md] text-green-700 hover:bg-green-50 transition-colors duration-200"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Carrinho de compras"
              className="relative flex items-center justify-center w-10 h-10 rounded-[--radius-md] text-green-700 hover:bg-green-50 transition-colors duration-200"
            >
              <ShoppingCart className="w-5 h-5" />
              <span
                className="absolute -top-1 -right-1 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                aria-live="polite"
              >
                0
              </span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              aria-label="Carrinho de compras"
              className="relative flex items-center justify-center w-11 h-11 rounded-[--radius-md] text-green-700 hover:bg-green-50 transition-colors duration-200"
            >
              <ShoppingCart className="w-5 h-5" />
              <span
                className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center"
                aria-live="polite"
              >
                0
              </span>
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="flex items-center justify-center w-11 h-11 rounded-[--radius-md] text-green-700 hover:bg-green-50 transition-colors duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden transition-all duration-300 ease-in-out',
          mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav
          className="px-4 pb-4 pt-2 border-t border-green-100"
          role="navigation"
          aria-label="Menu mobile"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center h-11 px-3 rounded-[--radius-sm] text-sm font-medium text-green-800 hover:bg-green-50 hover:text-green-600 transition-colors duration-200"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              className="flex items-center gap-2 h-11 px-3 rounded-[--radius-sm] text-sm font-medium text-green-800 hover:bg-green-50 hover:text-green-600 transition-colors duration-200"
            >
              <Search className="w-4 h-4" />
              Buscar
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
