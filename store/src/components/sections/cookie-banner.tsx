'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const CONSENT_KEY = 'ge-naturais-consent'

interface ConsentValue {
  consent: 'accepted' | 'rejected'
  date: string
}

export function CookieBanner() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY)
      if (!stored) {
        setShow(true)
      }
    } catch {
      // localStorage unavailable
      setShow(true)
    }
  }, [])

  function handleConsent(choice: 'accepted' | 'rejected') {
    const value: ConsentValue = {
      consent: choice,
      date: new Date().toISOString(),
    }
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(value))
    } catch {
      // silently ignore
    }
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-green-100 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-4 sm:px-6 py-4 animate-[fadeInUp_0.4s_ease-out]"
      role="dialog"
      aria-label="Consentimento de cookies"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-green-900 leading-relaxed">
            Utilizamos cookies para melhorar a sua experiência.{' '}
            <Link
              href="/privacidade"
              className="text-green-600 underline underline-offset-2 hover:text-green-700 transition-colors"
            >
              Saiba mais
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleConsent('rejected')}
            className="px-4 py-2 min-h-[44px] text-sm font-medium text-green-700 border border-green-300 rounded-[--radius-md] hover:bg-green-50 transition-colors duration-200"
          >
            Rejeitar
          </button>
          <button
            type="button"
            onClick={() => handleConsent('accepted')}
            className="px-4 py-2 min-h-[44px] text-sm font-medium text-white bg-green-700 rounded-[--radius-md] hover:bg-green-800 transition-colors duration-200"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  )
}
