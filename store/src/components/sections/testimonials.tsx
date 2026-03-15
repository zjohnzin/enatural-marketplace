const testimonials = [
  {
    name: 'Maria Silva',
    quote: 'Produtos de excelente qualidade, entrega super rapida!',
    stars: 5,
    verified: true,
  },
  {
    name: 'Carlos Santos',
    quote:
      'Melhor loja de suplementos naturais que ja comprei. Recomendo!',
    stars: 5,
    verified: true,
  },
  {
    name: 'Ana Oliveira',
    quote: 'O Morosil realmente funciona! Ja estou no segundo pote.',
    stars: 5,
    verified: true,
  },
  {
    name: 'Pedro Costa',
    quote:
      'Atendimento no WhatsApp muito rapido. Produto chegou bem embalado.',
    stars: 4,
    verified: true,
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
            i < count ? 'text-yellow-400' : 'text-gray-200'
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

import { cn } from '@/lib/utils'

export function Testimonials() {
  return (
    <section
      className="py-16 lg:py-24 bg-cream-dark"
      aria-label="Depoimentos de clientes"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-green-600 mb-2">
            Prova Social
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3">
            Clientes que compram, aprovam e voltam
          </h2>
          <p className="text-sm sm:text-base text-green-800/70 max-w-2xl mx-auto">
            Mais de 12.000 clientes satisfeitos ajudam a reduzir inseguranca e
            reforcam a confianca na compra.
          </p>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative p-5 lg:p-6 bg-cream-dark border border-green-100 rounded-[--radius-xl] shadow-[--shadow-card] motion-safe:animate-[fadeInUp_0.5s_ease-out_both]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Decorative Quote */}
              <span
                className="absolute top-3 right-4 font-display text-5xl text-green-200/40 leading-none select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <StarRating count={testimonial.stars} />

              <blockquote className="mt-3 mb-4 text-sm sm:text-base text-green-900 leading-relaxed relative z-10">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-2">
                {/* Avatar placeholder */}
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-medium shrink-0">
                  {testimonial.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-green-900 truncate">
                    {testimonial.name}
                  </p>
                  {testimonial.verified && (
                    <span className="inline-flex items-center gap-1 text-xs text-green-600">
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
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
