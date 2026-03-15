const steps = [
  {
    number: '01',
    title: 'Escolha por objetivo ou filtro',
    description:
      'Use os atalhos de compra para chegar mais rapido aos itens ideais para sua rotina.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Adicione ao carrinho ou monte um kit',
    description:
      'Compare precos, descontos e kits prontos para aumentar valor sem perder simplicidade.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Receba com confianca',
    description:
      'Aproveite pagamento seguro, suporte rapido e entrega para todo o Brasil.',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-6 h-6"
        aria-hidden="true"
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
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
        <div className="text-center mb-12 motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-green-600 mb-2">
            Compra Sem Complicacao
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3">
            Seu pedido em 3 passos
          </h2>
          <p className="text-sm sm:text-base text-green-800/70 max-w-2xl mx-auto">
            Um fluxo simples para descobrir, adicionar e receber seus produtos
            favoritos.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[60px] left-[16.67%] right-[16.67%] h-px bg-green-200"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative flex flex-col items-center text-center motion-safe:animate-[fadeInUp_0.5s_ease-out_both]"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Icon Circle */}
                <div className="relative z-10 flex items-center justify-center w-[72px] h-[72px] rounded-full bg-green-50 text-green-700 mb-4 ring-4 ring-white">
                  {step.icon}
                </div>

                {/* Step Number */}
                <span
                  className="font-display text-4xl lg:text-5xl text-green-100 leading-none mb-2 select-none"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <h3 className="font-display text-base lg:text-lg text-green-900 mb-2">
                  {step.title}
                </h3>

                <p className="text-sm text-green-700/70 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
