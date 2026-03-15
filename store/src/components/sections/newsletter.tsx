'use client'

import { useState, useCallback, type FormEvent } from 'react'
import { cn } from '@/lib/utils'

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      if (!email || !email.includes('@')) {
        setStatus('error')
        setErrorMsg('Por favor, insira um e-mail valido.')
        return
      }

      if (!consent) {
        setStatus('error')
        setErrorMsg('Voce precisa aceitar a Politica de Privacidade.')
        return
      }

      // Simulate success (would integrate with API)
      setStatus('success')
      setEmail('')
      setConsent(false)
    },
    [email, consent]
  )

  if (status === 'success') {
    return (
      <section
        id="newsletter"
        className="py-16 lg:py-24 bg-green-50"
        aria-label="Newsletter"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="max-w-xl mx-auto text-center motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
              <svg
                className="w-8 h-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl text-green-900 mb-3">
              Cupom enviado!
            </h2>
            <p className="text-sm sm:text-base text-green-800/70">
              Confira seu e-mail e use o cupom de 10% OFF na sua proxima compra.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="newsletter"
      className="py-16 lg:py-24 bg-green-50"
      aria-label="Newsletter"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          {/* Kicker */}
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-green-600 mb-2 motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
            Cupom &amp; Recompra
          </span>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.05s_both]">
            Ganhe 10% OFF na proxima compra
          </h2>

          <p className="text-sm sm:text-base text-green-800/70 mb-5 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.1s_both]">
            Receba o cupom por e-mail e continue economizando nos produtos que
            mais combinam com a sua rotina.
          </p>

          {/* Social Proof */}
          <div className="inline-flex items-center gap-2 text-sm text-green-700 mb-6 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.15s_both]">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <path d="M20 8v6M23 11h-6" />
            </svg>
            Junte-se a 12.000+ amantes de produtos naturais
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.2s_both]"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                autoComplete="email"
                spellCheck="false"
                placeholder="Seu melhor e-mail"
                aria-label="Endereco de e-mail"
                required
                className={cn(
                  'flex-1 h-12 px-4 rounded-[--radius-md] border text-sm',
                  'bg-white text-green-900 placeholder:text-green-400',
                  'focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500',
                  'transition-all duration-200',
                  status === 'error'
                    ? 'border-red-300'
                    : 'border-green-200'
                )}
              />
              <button
                type="submit"
                className={cn(
                  'h-12 px-6 rounded-[--radius-md] font-medium text-sm text-white',
                  'bg-terracotta hover:bg-terracotta-light',
                  'transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2',
                  'min-w-[44px] cursor-pointer'
                )}
              >
                Quero meu cupom
              </button>
            </div>

            {/* Consent */}
            <label className="flex items-start gap-2 text-left text-xs sm:text-sm text-green-700 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked)
                  if (status === 'error') setStatus('idle')
                }}
                required
                className="mt-0.5 w-4 h-4 rounded border-green-300 text-green-600 focus:ring-green-500 shrink-0"
              />
              <span>
                Li e aceito a{' '}
                <a
                  href="/privacy"
                  className="underline hover:text-green-900 transition-colors"
                >
                  Politica de Privacidade
                </a>{' '}
                para receber novidades da GE Naturais.
              </span>
            </label>

            {/* Error Message */}
            {status === 'error' && errorMsg && (
              <p className="text-sm text-red-600" role="alert">
                {errorMsg}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
