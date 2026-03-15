'use client'

import { cn } from '@/lib/utils'
import { ScrollAnimate } from '@/components/ui/scroll-animate'

const testimonials = [
  {
    name: 'Maria Helena S.',
    location: 'Sao Paulo, SP',
    quote: 'Depois de testar varias marcas, encontrei na GE Naturais produtos que realmente fazem diferenca. O Morosil ja esta no segundo pote!',
    stars: 5,
    verified: true,
    product: 'Morosil',
  },
  {
    name: 'Carlos Eduardo M.',
    location: 'Brasilia, DF',
    quote: 'Atendimento impecavel no WhatsApp, produto chegou antes do prazo e muito bem embalado. Ja recomendei para toda a familia.',
    stars: 5,
    verified: true,
    product: 'Vitamina D3+K2',
  },
  {
    name: 'Ana Beatriz O.',
    location: 'Curitiba, PR',
    quote: 'Qualidade incomparavel. A Maca Peruana deles e a melhor que ja experimentei. Sinto a diferenca na disposicao todos os dias.',
    stars: 5,
    verified: true,
    product: 'Maca Peruana',
  },
  {
    name: 'Pedro Henrique C.',
    location: 'Rio de Janeiro, RJ',
    quote: 'O desconto no PIX e real e o frete gratis compensa montar kits. Economizei quase R$80 na ultima compra.',
    stars: 5,
    verified: true,
    product: 'Kit Imunidade',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={cn(
            'w-4 h-4',
            i < count ? 'text-earth-500' : 'text-green-100'
          )}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section
      className="py-16 lg:py-24 bg-cream-dark"
      aria-label="Depoimentos de clientes"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollAnimate animation="fade-up" className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            +12.000 Clientes Satisfeitos
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-3 tracking-tight">
            Quem experimenta, recomenda e volta
          </h2>
          <p className="text-sm sm:text-base text-green-800/60 max-w-2xl mx-auto leading-relaxed">
            Historias reais de clientes que transformaram sua rotina de bem-estar com os suplementos GE Naturais.
          </p>
        </ScrollAnimate>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollAnimate
              key={testimonial.name}
              animation="fade-up"
              delay={index * 100}
            >
              <div className="relative p-5 lg:p-6 bg-white rounded-[--radius-xl] card-hover-lift h-full"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                {/* Decorative Quote */}
                <span
                  className="absolute top-3 right-4 font-display text-5xl text-green-100 leading-none select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                <StarRating count={testimonial.stars} />

                <blockquote className="mt-3 mb-5 text-sm sm:text-base text-green-900/90 leading-relaxed relative z-10">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Product tag */}
                <span className="inline-block text-[11px] font-medium uppercase tracking-wide text-green-600 bg-green-50 px-2.5 py-1 rounded-full mb-4">
                  {testimonial.product}
                </span>

                <div className="flex items-center gap-2.5">
                  {/* Avatar */}
                  <div className="w-9 h-9 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-sm">
                    {testimonial.name
                      .split(' ')
                      .filter((_, i, arr) => i === 0 || i === arr.length - 1)
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-green-900 truncate">
                      {testimonial.name}
                    </p>
                    <div className="flex items-center gap-1.5">
                      {testimonial.verified && (
                        <span className="inline-flex items-center gap-0.5 text-[11px] text-green-600 font-medium">
                          <svg
                            className="w-3 h-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            aria-hidden="true"
                          >
                            <path d="M20 6L9 17l-5-5" />
                          </svg>
                          Compra verificada
                        </span>
                      )}
                      <span className="text-[10px] text-green-700/40">|</span>
                      <span className="text-[11px] text-green-700/50">
                        {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  )
}
