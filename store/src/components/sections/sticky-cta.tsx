'use client'

import { useEffect, useState, useCallback } from 'react'
import { formatEUR } from '@/lib/utils'
import type { YampiSku } from '@/lib/yampi/types'

interface StickyCtaProps {
  productName: string
  selectedSku: YampiSku | null
  selectedKitSize: 1 | 3 | 5
  onBuy: () => void
  observeRef: React.RefObject<HTMLElement | null>
}

export function StickyCta({
  productName,
  selectedSku,
  selectedKitSize,
  onBuy,
  observeRef,
}: StickyCtaProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = observeRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldShow = !entry.isIntersecting
        setVisible(shouldShow)

        // Dispatch custom events for WhatsApp button positioning
        window.dispatchEvent(
          new CustomEvent(shouldShow ? 'sticky-cta-visible' : 'sticky-cta-hidden')
        )
      },
      { threshold: 0, rootMargin: '0px' }
    )

    observer.observe(target)
    return () => {
      observer.disconnect()
      // Clean up: hide on unmount
      window.dispatchEvent(new CustomEvent('sticky-cta-hidden'))
    }
  }, [observeRef])

  const price = selectedSku?.price_discount ?? selectedSku?.price_sale ?? 0

  const kitLabel =
    selectedKitSize === 1
      ? '1 Frasco'
      : selectedKitSize === 3
        ? '3 Frascos'
        : '5 Frascos'

  const handleClick = useCallback(() => {
    onBuy()
  }, [onBuy])

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-[45] lg:hidden transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
      role="complementary"
      aria-label={`Comprar ${productName}`}
    >
      <div className="bg-green-700 px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.15)]">
        <button
          type="button"
          onClick={handleClick}
          className="w-full flex items-center justify-center gap-2 py-2.5 min-h-[52px] rounded-[--radius-md] bg-white text-green-800 font-bold text-base sm:text-lg transition-all duration-200 active:scale-[0.98]"
        >
          <svg
            className="w-5 h-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          COMPRAR - {kitLabel} {formatEUR(price)}
        </button>
      </div>
    </div>
  )
}
