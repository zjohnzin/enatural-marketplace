'use client'

/**
 * CartToast -- Toast notification shown when item is added to cart.
 *
 * Renders at top-center of the viewport (fixed, z-70).
 * Auto-fades after 3 seconds with opacity transition.
 * Controlled externally by the Header via visible/onDismiss props.
 */

import { useEffect } from 'react'

interface CartToastProps {
  visible: boolean
  onDismiss: () => void
}

export function CartToast({ visible, onDismiss }: CartToastProps) {
  // Auto-dismiss after 3 seconds
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onDismiss, 3000)
    return () => clearTimeout(timer)
  }, [visible, onDismiss])

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        fixed top-4 left-1/2 -translate-x-1/2 z-[70]
        px-5 py-3 bg-green-700 text-white text-sm font-medium
        rounded-[--radius-md] shadow-[--shadow-premium]
        flex items-center gap-2
        transition-all duration-300 pointer-events-auto
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'}
      `}
    >
      <svg className="w-5 h-5 text-green-200 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M20 6L9 17l-5-5" />
      </svg>
      Adicionado ao carrinho!
    </div>
  )
}
