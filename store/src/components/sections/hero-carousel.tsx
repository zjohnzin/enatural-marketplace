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
    tag: 'Compra Natural Simplificada',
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
    title: 'Compre produtos naturais com confianca, curadoria e oferta clara',
    subtitle:
      'Entre pelos mais vendidos, aproveite frete gratis acima de R$150 e economize 5% no PIX com selecao de produtores verificados.',
    ctas: [
      { label: 'Comprar Mais Vendidos', href: '#produtos', variant: 'primary' },
      {
        label: 'Ver Kits com ate 25% OFF',
        href: '#kits',
        variant: 'secondary',
      },
    ],
    benefits: [
      'Frete gratis acima de R$150',
      '5% OFF no PIX',
      'Compra segura & suporte rapido',
    ],
    image: '/images/hero/hero-slide-1.png',
    gradient: 'from-green-800 to-green-900',
    headingLevel: 'h1',
  },
  {
    tag: 'Curadoria Verificada',
    tagIcon: (
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
      </svg>
    ),
    title: 'Os mais bem avaliados, escolhidos para sua proxima compra',
    subtitle:
      'Encontre produtos com alta avaliacao, origem confiavel e entrega para todo o Brasil em poucos cliques.',
    ctas: [
      {
        label: 'Comprar Selecionados',
        href: '#produtos',
        variant: 'primary',
      },
    ],
    image: '/images/hero/hero-slide-2.png',
    gradient: 'from-green-900 to-green-800',
    headingLevel: 'h2',
  },
  {
    tag: 'Ofertas Especiais',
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
    title: 'Kits prontos para economizar e decidir mais rapido',
    subtitle:
      'Combine os favoritos da GE Naturais em ofertas prontas para aumentar o valor da compra sem complicacao.',
    ctas: [
      { label: 'Montar Meu Kit', href: '#kits', variant: 'primary' },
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
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const handleImageError = useCallback((index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }))
  }, [])

  return (
    <section className="relative w-full overflow-hidden" aria-label="Banner principal">
      <div className="relative h-[420px] sm:h-[480px] lg:h-[549px]">
        {slides.map((slide, index) => {
          const Heading = slide.headingLevel
          const isActive = index === current
          const showImage = slide.image && !imageErrors[index]

          return (
            <div
              key={index}
              className={cn(
                'absolute inset-0 transition-opacity duration-700 ease-in-out',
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
                    ? 'bg-gradient-to-r from-green-900/85 via-green-900/60 to-transparent'
                    : `bg-gradient-to-br ${slide.gradient}`
                )}
                aria-hidden="true"
              />

              {/* Content */}
              <div className="relative h-full max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center">
                <div className="max-w-xl lg:max-w-2xl">
                  {/* Tag Badge */}
                  <div
                    className={cn(
                      'inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-4 transition-all duration-500',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0',
                      'bg-white/15 text-green-100 backdrop-blur-sm'
                    )}
                  >
                    {slide.tagIcon}
                    {slide.tag}
                  </div>

                  <Heading
                    className={cn(
                      'font-display text-2xl sm:text-3xl lg:text-[2.75rem] text-white leading-tight mb-4 transition-all duration-500 delay-100',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    )}
                  >
                    {slide.title}
                  </Heading>

                  <p
                    className={cn(
                      'text-sm sm:text-base text-green-100/90 leading-relaxed mb-6 max-w-lg transition-all duration-500 delay-200',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    )}
                  >
                    {slide.subtitle}
                  </p>

                  {/* CTAs */}
                  <div
                    className={cn(
                      'flex flex-col xs:flex-row gap-3 mb-6 transition-all duration-500 delay-300',
                      isActive
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-4 opacity-0'
                    )}
                  >
                    {slide.ctas.map((cta) => (
                      <a
                        key={cta.label}
                        href={cta.href}
                        className={cn(
                          'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[--radius-md] font-medium text-sm sm:text-base transition-all duration-200 min-h-[44px]',
                          cta.variant === 'primary'
                            ? 'bg-green-500 text-white hover:bg-green-400 hover:-translate-y-0.5 hover:shadow-lg'
                            : 'border border-white/30 text-white hover:bg-white/10 hover:border-white/50'
                        )}
                      >
                        {cta.label}
                        <svg
                          className="w-4 h-4"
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
                        'flex flex-wrap gap-x-4 gap-y-1.5 text-xs sm:text-sm text-green-200/80 transition-all duration-500 delay-[400ms]',
                        isActive
                          ? 'translate-y-0 opacity-100'
                          : 'translate-y-4 opacity-0'
                      )}
                      aria-label="Vantagens de compra"
                    >
                      {slide.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center gap-1.5 before:content-[''] before:w-1 before:h-1 before:bg-green-400 before:rounded-full"
                        >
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
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goTo(index)}
            className={cn(
              'rounded-full transition-all duration-300 min-w-[12px] min-h-[12px]',
              index === current
                ? 'w-8 h-3 bg-white'
                : 'w-3 h-3 bg-white/40 hover:bg-white/60'
            )}
            aria-label={`Slide ${index + 1}`}
            aria-current={index === current ? 'true' : 'false'}
          />
        ))}
      </div>
    </section>
  )
}
