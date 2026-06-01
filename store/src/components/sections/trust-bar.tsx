'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { ScrollAnimate } from '@/components/ui/scroll-animate'

// ─── Animated Counter Hook ─────────────────────────────────────

function useCountUp(target: number, duration: number = 2000) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  const animate = useCallback(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const startTime = performance.now()
    const isDecimal = target % 1 !== 0

    function step(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * target

      setValue(isDecimal ? Math.round(current * 10) / 10 : Math.round(current))

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [target, duration])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animate()
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [animate])

  return { value, ref }
}

// ─── Trust Items with Counter Targets ──────────────────────────

const trustItems = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
    title: 'Entrega para Todo o País',
    description: 'Portes grátis acima de R$150',
    counterTarget: null as number | null,
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20" />
      </svg>
    ),
    title: '5% de Desconto',
    description: 'Poupança em todas as compras',
    counterTarget: null,
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
    ),
    title: '100% Natural',
    description: 'Sem aditivos artificiais',
    counterTarget: null,
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Compra Segura',
    description: 'Selo SSL + Anti-fraude ativo',
    counterTarget: null,
  },
]

// ─── Social Counters (CRO-01) ──────────────────────────────────

function SocialCounter({
  target,
  suffix,
  label,
}: {
  target: number
  suffix: string
  label: string
}) {
  const { value, ref } = useCountUp(target, 2000)
  const isDecimal = target % 1 !== 0

  return (
    <div className="flex flex-col items-center text-center">
      <span ref={ref} className="text-2xl lg:text-3xl font-bold text-green-700 font-body tabular-nums">
        {isDecimal ? value.toFixed(1) : value.toLocaleString('pt-BR')}
        {suffix}
      </span>
      <span className="text-sm text-green-800/60 mt-1">{label}</span>
    </div>
  )
}

// ─── TrustBar Component ────────────────────────────────────────

export function TrustBar() {
  return (
    <section className="py-10 lg:py-14 bg-cream" aria-label="Diferenciais GE Naturais">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <h2 className="sr-only">Diferenciais GE Naturais</h2>

        {/* Trust Items Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {trustItems.map((item, index) => (
            <ScrollAnimate
              key={item.title}
              animation="fade-up"
              delay={index * 100}
              duration={500}
            >
              <div className="flex items-center gap-3 lg:gap-4 p-4 lg:p-5 bg-white rounded-[--radius-lg] card-hover-lift"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-50 text-green-700 shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base lg:text-lg font-semibold text-green-900 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-green-700/60 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>

        {/* Animated Social Counters (CRO-01) */}
        <div className="mt-8 pt-8 border-t border-green-100">
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
            <SocialCounter target={8000} suffix="+" label="clientes satisfeitos" />
            <SocialCounter target={4.8} suffix="/5" label="avaliação média" />
            <SocialCounter target={30} suffix="" label="dias de garantia" />
          </div>
        </div>
      </div>
    </section>
  )
}
