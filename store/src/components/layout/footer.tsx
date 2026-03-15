import Link from 'next/link'
import { Shield, Lock } from 'lucide-react'

const institutionalLinks = [
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#contato', label: 'Contato' },
]

const helpLinks = [
  { href: '/#faq', label: 'Perguntas Frequentes' },
  { href: '/privacy', label: 'Politica de Privacidade' },
  { href: '/terms', label: 'Termos de Uso' },
]

const contactLinks = [
  {
    href: 'https://wa.me/5561982306759',
    label: 'WhatsApp',
    external: true,
  },
  {
    href: 'mailto:contato@genaturais.com.br',
    label: 'contato@genaturais.com.br',
    external: false,
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-green-900 text-green-100" role="contentinfo">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-display text-xl text-cream mb-3">
              GE Naturais
            </h3>
            <p className="text-sm text-green-200 leading-relaxed max-w-xs">
              Suplementos naturais de alta qualidade para quem busca
              mais saude, vitalidade e bem-estar.
            </p>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="font-display text-base text-cream mb-4">
              Institucional
            </h4>
            <ul className="space-y-2.5">
              {institutionalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-green-200 hover:text-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ajuda */}
          <div>
            <h4 className="font-display text-base text-cream mb-4">
              Ajuda
            </h4>
            <ul className="space-y-2.5">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-green-200 hover:text-cream transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-display text-base text-cream mb-4">
              Contato
            </h4>
            <ul className="space-y-2.5">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-green-200 hover:text-cream transition-colors duration-200"
                    {...(link.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Security Seals + Copyright */}
        <div className="mt-10 pt-8 border-t border-green-800">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Security Seals */}
            <div className="flex items-center gap-4 text-green-300">
              <div className="flex items-center gap-1.5 text-xs">
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>SSL Seguro</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>Compra Segura</span>
              </div>
            </div>

            {/* Copyright */}
            <p className="text-xs text-green-400">
              &copy; {currentYear} GE Naturais. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
