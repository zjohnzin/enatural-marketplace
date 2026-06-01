'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import { ScrollAnimate } from '@/components/ui/scroll-animate'

const faqItems = [
  {
    question: 'Como funcionam os portes grátis?',
    answer:
      'Compras acima de R$150 têm portes grátis para todo o país. O prazo médio de entrega é de 3 a 7 dias úteis, com rastreio em tempo real através do seu painel de encomendas.',
  },
  {
    question: 'Os suplementos são realmente naturais?',
    answer:
      'Sim, 100%. Todos os produtos da GE Naturais passam por uma curadoria rigorosa. Trabalhamos apenas com produtores que possuem certificação de origem, relatórios técnicos e boas práticas de fabrico.',
  },
  {
    question: 'Posso trocar ou devolver se não gostar?',
    answer:
      'Tem até 7 dias após a receção para solicitar a troca ou devolução sem burocracia. Basta entrar em contacto através do nosso WhatsApp que resolvemos rapidamente.',
  },
  {
    question: 'Quais as formas de pagamento aceites?',
    answer:
      'Aceitamos vários métodos de pagamento seguros, incluindo cartões Visa e Mastercard, com a opção de pagamento em prestações. Todas as transações são processadas de forma segura no checkout.',
  },
  {
    question: 'Como escolher o suplemento certo para mim?',
    answer:
      'Use os nossos atalhos de compra na homepage para filtrar por objetivo (energia, imunidade, emagrecimento). Também pode comparar kits prontos ou falar com a nossa equipa no WhatsApp para uma recomendação personalizada.',
  },
  {
    question: 'Os produtos têm registo nas entidades reguladoras?',
    answer:
      'Sim. Todos os suplementos alimentares comercializados na GE Naturais possuem a devida notificação junto das entidades reguladoras competentes, conforme exigido pela legislação em vigor.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  return (
    <section
      id="faq"
      className="py-16 lg:py-24 bg-cream"
      aria-label="Perguntas frequentes"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollAnimate animation="fade-up" className="text-center mb-12">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-3">
            Esclareça as Suas Dúvidas
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] text-green-900 mb-3 tracking-tight">
            Tudo o que precisa de saber antes de comprar
          </h2>
          <p className="text-base sm:text-lg text-green-800/60 max-w-2xl mx-auto leading-relaxed">
            Respondemos às dúvidas mais comuns sobre portes de envio, pagamento, qualidade e devolução para que possa comprar com total tranquilidade.
          </p>
        </ScrollAnimate>

        {/* FAQ Accordion */}
        <ScrollAnimate animation="fade-up" delay={150} className="max-w-3xl mx-auto">
          <div className="space-y-3">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={index}
                  className={cn(
                    'bg-white rounded-[--radius-lg] border overflow-hidden transition-all duration-300',
                    isOpen
                      ? 'border-green-200 shadow-[--shadow-card-hover]'
                      : 'border-green-100 shadow-[--shadow-card]'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(index)}
                    className={cn(
                      'flex items-center justify-between w-full px-5 py-4 lg:px-6 lg:py-5 text-left min-h-[44px]',
                      'text-base sm:text-lg font-medium text-green-900',
                      'hover:bg-green-50/50 transition-colors duration-200',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500'
                    )}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="pr-4 font-display tracking-tight">{item.question}</span>
                    <div
                      className={cn(
                        'flex items-center justify-center w-8 h-8 rounded-full shrink-0 transition-all duration-300',
                        isOpen
                          ? 'bg-green-700 text-white rotate-180'
                          : 'bg-green-50 text-green-600'
                      )}
                    >
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    className={cn(
                      'overflow-hidden transition-all duration-300 ease-in-out',
                      isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                    )}
                    aria-labelledby={`faq-question-${index}`}
                  >
                    <div className="px-5 pb-4 lg:px-6 lg:pb-5">
                      <p className="text-base text-green-800/70 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </ScrollAnimate>

        {/* CTA below FAQ */}
        <ScrollAnimate animation="fade-up" delay={300} className="text-center mt-10">
          <p className="text-sm text-green-800/60 mb-4">
            Ainda tem dúvidas? A nossa equipa está pronta para ajudar.
          </p>
          <a
            href="https://wa.me/351926585686"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[--radius-md] bg-green-700 text-white text-base font-medium hover:bg-green-800 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 min-h-[44px]"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Falar no WhatsApp
          </a>
        </ScrollAnimate>
      </div>
    </section>
  )
}
