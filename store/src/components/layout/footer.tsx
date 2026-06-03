import Link from 'next/link'

const institutionalLinks = [
  { href: '/#sobre', label: 'Sobre a GE Naturais' },
  { href: '/#sellers', label: 'Seja um Vendedor' },
  { href: '/#blog-preview', label: 'Blog' },
]

const helpLinks = [
  { href: '/#faq', label: 'Apoio ao Cliente' },
  { href: '/termos', label: 'Trocas e Devoluções' },
  { href: '/privacidade', label: 'Política de Privacidade' },
  { href: '/termos', label: 'Termos de Utilização' },
]

const categoryLinks = [
  { href: '/#purchase-path', label: 'Suplementos Naturais' },
  { href: '/#purchase-path', label: 'Vitaminas e Minerais' },
  { href: '/#purchase-path', label: 'Emagrecedores' },
  { href: '/#purchase-path', label: 'Energia e Vitalidade' },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-green-900 text-green-100" role="contentinfo">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex flex-col items-start gap-[2px] no-underline mb-5 group" aria-label="GE Naturais">
              <div className="flex items-end relative">
                <span className="font-display text-[3rem] font-bold leading-none text-white tracking-[-0.02em]">
                  GE
                </span>
                <svg
                  className="w-[22px] h-[22px] text-[#52B788] relative top-[-18px] left-[-4px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
                </svg>
              </div>
              <span className="font-display text-[1.2rem] text-white tracking-[0.08em] -mt-1.5">
                Naturais
              </span>
              <span className="font-body text-[0.72rem] text-earth-500 italic tracking-[0.04em]">
                Para uma vida mais saudável.
              </span>
            </Link>
            <p className="text-base text-green-200/70 leading-relaxed mb-1">
              Para uma vida mais saudável, a sério.
            </p>
            <p className="text-sm lg:text-base text-green-200/50 leading-relaxed max-w-xs mb-5">
              Suplementos naturais com proveniência rastreável, curadoria rigorosa e entrega para todo o país. Ligamos a ciência e a natureza à sua saúde.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/enatural_br/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Siga a GE Naturais no Instagram"
                className="flex items-center justify-center w-12 h-12 sm:w-10 sm:h-10 rounded-full bg-green-800 text-green-200 hover:bg-green-700 hover:text-cream hover:scale-110 transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://wa.me/351926585686"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fale connosco no WhatsApp"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-green-800 text-green-200 hover:bg-green-700 hover:text-cream hover:scale-110 transition-all duration-300"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Institucional */}
          <nav aria-label="Institucional">
            <h3 className="font-display text-lg text-cream mb-4 tracking-tight">
              Institucional
            </h3>
            <ul className="space-y-2.5">
              {institutionalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm lg:text-base text-green-200/70 hover:text-cream hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Apoio ao Cliente */}
          <nav aria-label="Apoio ao Cliente">
            <h3 className="font-display text-lg text-cream mb-4 tracking-tight">
              Apoio ao Cliente
            </h3>
            <ul className="space-y-2.5">
              {helpLinks.map((link, i) => (
                <li key={`${link.label}-${i}`}>
                  <Link
                    href={link.href}
                    className="text-sm lg:text-base text-green-200/70 hover:text-cream hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categorias */}
          <nav aria-label="Categorias">
            <h3 className="font-display text-lg text-cream mb-4 tracking-tight">
              Categorias
            </h3>
            <ul className="space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm lg:text-base text-green-200/70 hover:text-cream hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Security Seals */}
        <div className="mt-10 pt-8 border-t border-green-800/60" aria-label="Selos de segurança e certificação">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-10 mb-8">
            {/* Site Seguro */}
            <div className="flex items-center gap-2.5 text-green-300 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-800/60 text-green-300 group-hover:bg-green-800 group-hover:text-cream transition-all duration-300">
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
              </div>
              <div>
                <span className="block text-xs font-medium text-green-200">Site Seguro</span>
                <span className="block text-[11px] text-green-400">Certificado SSL 256-bit</span>
              </div>
            </div>

            {/* Pagamento Protegido */}
            <div className="flex items-center gap-2.5 text-green-300 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-800/60 text-green-300 group-hover:bg-green-800 group-hover:text-cream transition-all duration-300">
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <span className="block text-xs font-medium text-green-200">Compra Protegida</span>
                <span className="block text-[11px] text-green-400">Anti-fraude ativo</span>
              </div>
            </div>

            {/* Dados Criptografados */}
            <div className="flex items-center gap-2.5 text-green-300 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-800/60 text-green-300 group-hover:bg-green-800 group-hover:text-cream transition-all duration-300">
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div>
                <span className="block text-xs font-medium text-green-200">Conforme o RGPD</span>
                <span className="block text-[11px] text-green-400">Dados encriptados</span>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-green-800/60">
            <div className="flex items-center gap-3 text-green-300">
              <span className="text-xs text-green-400">Pagamentos:</span>
              <div className="flex items-center gap-2">
                {['MB WAY', 'Multibanco', 'Visa', 'Mastercard', 'PayPal'].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 bg-green-800/50 rounded-[--radius-sm] text-[11px] font-medium text-green-200 hover:bg-green-800 transition-colors duration-200"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 text-xs text-green-400">
              <Link href="/privacidade" className="hover:text-cream transition-colors">
                Privacidade
              </Link>
              <span>|</span>
              <Link href="/termos" className="hover:text-cream transition-colors">
                Termos
              </Link>
            </div>
          </div>

          {/* Business Info (Decreto-Lei n.º 24/2014 — contratos à distância) */}
          <div className="mt-6 pt-5 border-t border-green-800/40 text-center space-y-1.5">
            <p className="text-[11px] text-green-400/60 leading-relaxed">
              GE Naturais, Lda. | NIF: XXXXXXXXX
            </p>
            <p className="text-[11px] text-green-400/60 leading-relaxed">
              Lisboa, Portugal | WhatsApp:{' '}
              <a
                href="https://wa.me/351926585686"
                className="hover:text-cream transition-colors"
              >
                +351 926 585 686
              </a>{' '}
              | E-mail:{' '}
              <a
                href="mailto:contacto@realdesign.tech"
                className="hover:text-cream transition-colors"
              >
                contacto@realdesign.tech
              </a>
            </p>
            <p className="text-[10px] text-green-400/40">
              &copy; {currentYear} GE Naturais. Todos os direitos reservados.
            </p>
            <p className="text-[10px] text-green-400/40 leading-relaxed">
              Loja desenvolvida pela Real Design ·{' '}
              <a
                href="mailto:contacto@realdesign.tech"
                className="hover:text-cream transition-colors"
              >
                contacto@realdesign.tech
              </a>{' '}
              ·{' '}
              <a
                href="https://wa.me/351926585686"
                className="hover:text-cream transition-colors"
              >
                +351 926 585 686
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
