'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export function WhatsAppFloat() {
  const [shiftUp, setShiftUp] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const pathname = usePathname()

  // Detect product page and extract product name from the h1
  const [productName, setProductName] = useState<string | null>(null)
  const isProductPage = pathname.startsWith('/produto/')

  useEffect(() => {
    if (!isProductPage) {
      setProductName(null)
      return
    }
    // Read product name from page h1
    const h1 = document.querySelector('article h1')
    if (h1?.textContent) {
      setProductName(h1.textContent.trim())
    }
  }, [pathname, isProductPage])

  // Build WhatsApp message based on context
  const waMessage = productName
    ? `Ola! Tenho uma duvida sobre o produto ${productName}. Pode ajudar-me?`
    : 'Ola! Gostaria de saber mais sobre os produtos GE Naturais.'

  const waUrl = `https://wa.me/351926585686?text=${encodeURIComponent(waMessage)}`

  // Listen for sticky CTA visibility to shift position
  useEffect(() => {
    function handleVisible() {
      setShiftUp(true)
    }
    function handleHidden() {
      setShiftUp(false)
    }

    window.addEventListener('sticky-cta-visible', handleVisible)
    window.addEventListener('sticky-cta-hidden', handleHidden)
    return () => {
      window.removeEventListener('sticky-cta-visible', handleVisible)
      window.removeEventListener('sticky-cta-hidden', handleHidden)
    }
  }, [])

  // Tooltip: show after 5s, only once per session
  useEffect(() => {
    const tooltipKey = 'ge-naturais-wa-tooltip'
    try {
      if (sessionStorage.getItem(tooltipKey)) return
    } catch {
      // sessionStorage unavailable
    }

    const showTimer = setTimeout(() => {
      setShowTooltip(true)
      try {
        sessionStorage.setItem(tooltipKey, '1')
      } catch {
        // ignore
      }
    }, 5000)

    const hideTimer = setTimeout(() => {
      setShowTooltip(false)
    }, 10000)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(hideTimer)
    }
  }, [])

  return (
    <div
      className="fixed right-6 z-[35] transition-all duration-300 ease-out"
      style={{ bottom: shiftUp ? '5.5rem' : '1.5rem' }}
    >
      {/* Tooltip bubble */}
      <div
        className={`absolute bottom-full right-0 mb-2 whitespace-nowrap transition-all duration-300 pointer-events-none ${
          showTooltip
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-1'
        }`}
        aria-hidden={!showTooltip}
      >
        <div className="bg-green-900 text-white text-sm px-3 py-1.5 rounded-[--radius-md] shadow-lg">
          {productName ? `Duvida sobre ${productName}?` : 'Precisa de ajuda?'}
          <div className="absolute top-full right-5 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-green-900" />
        </div>
      </div>

      {/* WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={productName ? `Duvida sobre ${productName}? Fale connosco no WhatsApp!` : 'Precisa de ajuda? Fale connosco no WhatsApp!'}
        title={productName ? `Duvida sobre ${productName}?` : 'Precisa de ajuda? Fale connosco!'}
        className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 motion-safe:animate-[pulse-whatsapp_2s_ease-in-out_3]"
      >
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
