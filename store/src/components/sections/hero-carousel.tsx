'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface HeroSlide {
  tag: string
  tagIcon: React.ReactNode
  title: string
  subtitle: string
  ctas: Array<{
    label: string
    href: string
    variant: 'primary' | 'secondary'
  }>
  benefits?: string[]
  image?: string
  gradient: string
  headingLevel: 'h1' | 'h2'
}

const slides: HeroSlide[] = [
  {
    tag: 'Suplementação Natural a Sério',
    tagIcon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
    ),
    title: 'A sua saúde merece o que a natureza tem de melhor',
    subtitle:
      'Descubra suplementos com proveniência rastreável, formulações de alta concentração e resultados que sente no corpo. Portes grátis acima de R$150 e 5% de desconto no pagamento.',
    ctas: [
      { label: 'Ver Mais Vendidos', href: '#produtos', variant: 'primary' },
      {
        label: 'Montar o Meu Kit com Desconto',
        href: '#kits',
        variant: 'secondary',
      },
    ],
    benefits: [
      'Portes grátis acima de R$150',
      '5% de desconto no pagamento',
      'Devolução garantida em 7 dias',
    ],
    image: '/images/hero/hero-slide-1.png',
    gradient: 'from-green-800 to-green-900',
    headingLevel: 'h1',
  },
  {
    tag: 'Curadoria com Ciência e Transparência',
    tagIcon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Cada produto selecionado por especialistas em quem pode confiar',
    subtitle:
      'Mais de 12.000 clientes satisfeitos comprovam: aqui encontra suplementos com avaliação real, certificação de origem e entrega rápida para todo o país.',
    ctas: [
      {
        label: 'Explorar Catálogo Completo',
        href: '#produtos',
        variant: 'primary',
      },
    ],
    image: '/images/hero/hero-slide-2.png',
    gradient: 'from-green-900 to-green-800',
    headingLevel: 'h2',
  },
  {
    tag: 'Economia Inteligente em Kits',
    tagIcon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
      </svg>
    ),
    title: 'Kits prontos com até 25% de desconto para quem quer resultados a sério',
    subtitle:
      'Combine os suplementos favoritos da GE Naturais em ofertas exclusivas. Mais poupança, menos indecisão, resultados mais rápidos.',
    ctas: [
      { label: 'Ver Kits Promocionais', href: '#kits', variant: 'primary' },
    ],
    image: '/images/hero/hero-slide-3.png',
    gradient: 'from-green-800 via-green-900 to-green-800',
    headingLevel: 'h2',
  },
]

export function HeroCarousel() {
  const [current, setCurrent] = useState(0)
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({})

  const goTo = useCallback((index: number) => {
    setCurrent(index)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const handleImageError = useCallback((index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }))
  }, [])

  return (
    <section className="relative w-full overflow-hidden" aria-label="Banner principal">
      <div className="relative h-[480px] sm:h-[520px] lg:h-[580px]">
        {slides.map((slide, index) => {
          const Heading = slide.headingLevel
          const isActive = index === current
          const showImage = slide.image && !imageErrors[index]

          return (
            <div
              key={index}
              className={cn(
                'absolute inset-0 transition-opacity duration-1000 ease-in-out',
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              )}
              aria-hidden={!isActive}
            >
              {/* Background: Image or Gradient Fallback */}
              {showImage ? (
                <Image
                  src={slide.image!}
                  alt=""
                  fill
                  className="object-cover"
                  priority={index === 0}
                  onError={() => handleImageError(index)}
                />
              ) : null}
              <div
                className={cn(
                  'absolute inset-0',
                  showImage
                    ? 'bg-gradient-to-r from-green-900/90 via-green-900/65 to-green-900/20'
                    : `bg-gradient-to-br ${slide.gradient}`
                )}
                aria-hidden="true"
              />

              {/* Decorative overlay pattern */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
                aria-hidden="true"
              />

              {/* Content */}
              <div className="relative h-full max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center">
                <div className="max-w-xl lg:max-w-2xl">
                  {/* Tag Badge */}
                  <div
                    className={cn(
                      'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-5 transition-all duration-700',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0',
                      'bg-white/15 text-green-100 backdrop-blur-sm border border-white/10'
                    )}
                  >
                    {slide.tagIcon}
                    {slide.tag}
                  </div>

                  <Heading
                    className={cn(
                      'font-display text-[1.75rem] sm:text-[2rem] lg:text-[2.75rem] xl:text-5xl text-white leading-[1.15] mb-5 transition-all duration-700 delay-100',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    )}
                  >
                    {slide.title}
                  </Heading>

                  <p
                    className={cn(
                      'text-sm sm:text-base lg:text-lg text-green-100/90 leading-relaxed mb-7 max-w-lg transition-all duration-700 delay-200',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    )}
                  >
                    {slide.subtitle}
                  </p>

                  {/* CTAs */}
                  <div
                    className={cn(
                      'flex flex-col xs:flex-row gap-3 mb-7 transition-all duration-700 delay-300',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-6 opacity-0'
                    )}
                  >
                    {slide.ctas.map((cta) => (
                      <a
                        key={cta.label}
                        href={cta.href}
                        className={cn(
                          'inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-[--radius-md] font-medium text-sm sm:text-base transition-all duration-300 min-h-[48px]',
                          cta.variant === 'primary'
                            ? 'bg-green-500 text-white hover:bg-green-400 hover:-translate-y-1 hover:shadow-xl shadow-lg shadow-green-900/30'
                            : 'border border-white/30 text-white hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5'
                        )}
                      >
                        {cta.label}
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </a>
                    ))}
                  </div>

                  {/* Benefits List */}
                  {slide.benefits && (
                    <ul
                      className={cn(
                        'flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-green-200/85 transition-all duration-700 delay-[400ms]',
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-6 opacity-0'
                      )}
                      aria-label="Vantagens de compra"
                    >
                      {slide.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-2"
                        >
                          <svg
                            className="w-3.5 h-3.5 text-green-400 shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            aria-hidden="true"
                          >
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Dot Navigation */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goTo(index)}
            className={cn(
              'rounded-full transition-all duration-500 min-w-[12px] min-h-[12px]',
              index === current
                ? 'w-10 h-3 bg-white shadow-md'
                : 'w-3 h-3 bg-white/40 hover:bg-white/60'
            )}
            aria-label={`Slide ${index + 1}`}
            aria-current={index === current ? 'true' : 'false'}
          />
        ))}
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream to-transparent z-[11] pointer-events-none"
        aria-hidden="true"
      />
    </section>
  )
}
