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
    title: 'Entrega Rapida',
    description: 'Para todo o Brasil',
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
    description: 'Desconto em todas as compras',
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
        <path d="M12 22c4-4 8-7.5 8-12a8 8 0 10-16 0c0 4.5 4 8 8 12z" />
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34" />
      </svg>
    ),
    title: '100% Natural',
    description: 'Produtos certificados',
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
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: 'Produtores Verificados',
    description: 'Curadoria com origem rastreavel',
  },
]

export function TrustBar() {
  return (
    <section className="py-10 lg:py-14 bg-cream" aria-label="Beneficios">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <h2 className="sr-only">Diferenciais GE Naturais</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {trustItems.map((item, index) => (
            <div
              key={item.title}
              className="flex items-center gap-3 lg:gap-4 p-4 lg:p-5 bg-white rounded-[--radius-lg] shadow-[--shadow-card] motion-safe:animate-[fadeInUp_0.5s_ease-out_both]"
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-50 text-green-700 shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-sm lg:text-base text-green-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-xs lg:text-sm text-green-700/70 mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
