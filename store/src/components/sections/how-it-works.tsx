'use client'

import { ScrollAnimate } from '@/components/ui/scroll-animate'

const steps = [
  {
    number: '01',
    title: 'Escolha pelo seu objetivo',
    description:
      'Use os filtros inteligentes para encontrar exatamente o que o seu corpo precisa: energia, imunidade, emagrecimento ou relaxamento.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Monte o seu pedido com poupança',
    description:
      'Compare preços, aproveite kits com até 25% OFF e garanta 5% de desconto extra com os nossos métodos de pagamento seguros. A sua saúde e o seu bolso agradecem.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <path d="M3 6h18" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Receba com total confiança',
    description:
      'Pagamento seguro, rastreio em tempo real e apoio ao cliente humanizado no WhatsApp. Satisfação garantida ou devolução em 14 dias.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-24 bg-white"
      aria-label="Como funciona"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollAnimate animation="fade-up" className="text-center mb-14">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            Simples e Seguro
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-3 tracking-tight">
            Do clique à sua porta em 3 passos
          </h2>
          <p className="text-base sm:text-lg text-green-800/60 max-w-2xl mx-auto leading-relaxed">
            Comprar suplementos naturais de qualidade nunca foi tão fácil. Sem complicações, sem letras miudinhas.
          </p>
        </ScrollAnimate>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[52px] left-[20%] right-[20%] h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--color-green-200), var(--color-green-300), var(--color-green-200), transparent)',
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            {steps.map((step, index) => (
              <ScrollAnimate
                key={step.number}
                animation="fade-up"
                delay={index * 150}
              >
                <div className="relative flex flex-col items-center text-center">
                  {/* Icon Circle */}
                  <div className="relative z-10 flex items-center justify-center w-[80px] h-[80px] rounded-full bg-green-50 text-green-700 mb-5 ring-4 ring-white shadow-sm transition-all duration-300 hover:shadow-md hover:bg-green-100 hover:scale-105">
                    {step.icon}
                  </div>

                  {/* Step Number */}
                  <span
                    className="font-display text-5xl lg:text-6xl text-green-300 leading-none mb-2 select-none"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <h3 className="font-display text-xl lg:text-2xl font-semibold text-green-900 mb-2 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-sm lg:text-base text-green-700/60 leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
