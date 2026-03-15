'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

const faqItems = [
  {
    question: 'Como funciona o frete gratis?',
    answer:
      'Oferecemos frete gratis para compras acima de R$150. O prazo de entrega varia de 3 a 7 dias uteis dependendo da sua regiao.',
  },
  {
    question: 'Os produtos sao realmente organicos?',
    answer:
      'Sim. Todos os itens com selo "Organico" possuem certificacao oficial, e nossa curadoria trabalha apenas com produtores auditados por orgaos reconhecidos.',
  },
  {
    question: 'Qual a politica de trocas e devolucoes?',
    answer:
      'Voce tem ate 7 dias corridos apos o recebimento para solicitar troca ou devolucao. Nossa equipe atende rapidamente pelo WhatsApp para resolver sem burocracia.',
  },
  {
    question: 'Quais formas de pagamento sao aceitas?',
    answer:
      'Aceitamos PIX com 5% de desconto, cartoes Visa, Mastercard e Elo, alem de boleto bancario com prazo de compensacao de ate 3 dias uteis.',
  },
  {
    question: 'Preciso de ajuda para escolher o produto certo?',
    answer:
      'Sim. Voce pode usar os atalhos de compra da homepage, comparar kits ou chamar nosso atendimento no WhatsApp para uma recomendacao rapida.',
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
        <div className="text-center mb-10 motion-safe:animate-[fadeInUp_0.5s_ease-out_both]">
          <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-green-600 mb-2">
            Objecoes Respondidas
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-green-900 mb-3">
            Tire as ultimas duvidas e finalize com confianca
          </h2>
          <p className="text-sm sm:text-base text-green-800/70 max-w-2xl mx-auto">
            Frete, pagamento, origem e trocas explicados rapidamente para
            remover objecoes antes do clique final.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-3 motion-safe:animate-[fadeInUp_0.5s_ease-out_0.15s_both]">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index

            return (
              <div
                key={index}
                className="bg-white rounded-[--radius-lg] border border-green-100 shadow-[--shadow-card] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className={cn(
                    'flex items-center justify-between w-full px-5 py-4 lg:px-6 lg:py-5 text-left min-h-[44px]',
                    'text-sm sm:text-base font-medium text-green-900',
                    'hover:bg-green-50/50 transition-colors duration-200',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500'
                  )}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="pr-4">{item.question}</span>
                  <svg
                    className={cn(
                      'w-5 h-5 text-green-600 shrink-0 transition-transform duration-300',
                      isOpen && 'rotate-180'
                    )}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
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
                    <p className="text-sm sm:text-base text-green-800/80 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
