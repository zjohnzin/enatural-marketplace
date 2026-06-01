'use client'

import { useState, useCallback, type FormEvent } from 'react'
import { cn } from '@/lib/utils'
import { ScrollAnimate } from '@/components/ui/scroll-animate'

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
        setErrorMsg('Por favor, introduza um e-mail válido.')
        return
      }

      if (!consent) {
        setStatus('error')
        setErrorMsg('Tem de aceitar a Política de Privacidade.')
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
          <ScrollAnimate animation="scale" className="max-w-xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4 animate-[scaleIn_0.5s_ease-out]">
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
            <h2 className="font-display text-2xl sm:text-3xl text-green-900 mb-3 tracking-tight">
              Cupão enviado com sucesso!
            </h2>
            <p className="text-sm sm:text-base text-green-800/60 leading-relaxed">
              Verifique o seu e-mail e use o cupão de <strong className="text-green-700">10% OFF</strong> na sua próxima compra. A oferta é exclusiva e por tempo limitado.
            </p>
          </ScrollAnimate>
        </div>
      </section>
    )
  }

  return (
    <section
      id="newsletter"
      className="py-16 lg:py-24 bg-green-50 relative overflow-hidden"
      aria-label="Newsletter"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231B4332' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} aria-hidden="true" />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-xl mx-auto text-center">
          {/* Kicker */}
          <ScrollAnimate animation="fade-up">
            <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
              Oferta Exclusiva
            </span>
          </ScrollAnimate>

          <ScrollAnimate animation="fade-up" delay={50}>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-3 tracking-tight">
              Ganhe 10% OFF na sua primeira compra
            </h2>
          </ScrollAnimate>

          <ScrollAnimate animation="fade-up" delay={100}>
            <p className="text-base sm:text-lg text-green-800/60 mb-5 leading-relaxed">
              Registe o seu melhor e-mail e receba um cupão exclusivo. Aproveite para conhecer os nossos suplementos com desconto especial.
            </p>
          </ScrollAnimate>

          {/* Social Proof */}
          <ScrollAnimate animation="fade-up" delay={150}>
            <div className="inline-flex items-center gap-2 text-sm text-green-700 mb-7 bg-white/60 px-4 py-2 rounded-full">
              <div className="flex -space-x-2">
                {['MH', 'CE', 'AB'].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-7 h-7 rounded-full bg-green-700 text-white text-[10px] font-bold flex items-center justify-center border-2 border-green-50"
                    style={{ zIndex: 3 - i }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium">
                12.000+ clientes já receberam
              </span>
            </div>
          </ScrollAnimate>

          {/* Form */}
          <ScrollAnimate animation="fade-up" delay={200}>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3"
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
                  placeholder="O seu melhor e-mail"
                  aria-label="Endereço de e-mail"
                  required
                  className={cn(
                    'flex-1 h-12 px-5 rounded-[--radius-md] border text-sm',
                    'bg-white text-green-900 placeholder:text-green-400',
                    'focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500',
                    'transition-all duration-300',
                    status === 'error'
                      ? 'border-red-300'
                      : 'border-green-200'
                  )}
                />
                <button
                  type="submit"
                  className={cn(
                    'h-12 px-7 rounded-[--radius-md] font-medium text-sm text-white',
                    'bg-terracotta hover:bg-terracotta-light',
                    'transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2',
                    'min-w-[44px] cursor-pointer'
                  )}
                >
                  Quero o meu cupão de 10% OFF
                </button>
              </div>

              {/* Consent */}
              <label className="flex items-start gap-2 text-left text-xs sm:text-sm text-green-700/70 cursor-pointer">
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
                    Política de Privacidade
                  </a>{' '}
                  para receber novidades e ofertas exclusivas da GE Naturais.
                </span>
              </label>

              {/* Error Message */}
              {status === 'error' && errorMsg && (
                <p className="text-sm text-red-600" role="alert">
                  {errorMsg}
                </p>
              )}
            </form>
          </ScrollAnimate>
        </div>
      </div>
    </section>
  )
}
