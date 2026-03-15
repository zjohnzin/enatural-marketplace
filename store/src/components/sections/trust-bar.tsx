'use client'

import { ScrollAnimate } from '@/components/ui/scroll-animate'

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
    title: 'Entrega para Todo Brasil',
    description: 'Frete gratis acima de R$150',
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
    title: '5% OFF no PIX',
    description: 'Economia em todas as compras',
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
  },
]

export function TrustBar() {
  return (
    <section className="py-10 lg:py-14 bg-cream" aria-label="Diferenciais GE Naturais">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <h2 className="sr-only">Diferenciais GE Naturais</h2>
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
                  <h3 className="font-display text-sm lg:text-base text-green-900 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs lg:text-sm text-green-700/60 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollAnimate>
          ))}
        </div>
      </div>
    </section>
  )
}
