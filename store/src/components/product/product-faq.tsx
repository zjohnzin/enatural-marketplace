'use client'

import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'
import type { ProductFAQ } from '@/data/product-details'

interface ProductFAQProps {
  faqs: ProductFAQ[]
  productName: string
}

export function ProductFAQSection({ faqs, productName }: ProductFAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleItem = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  if (faqs.length === 0) return null

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="text-center mb-8">
        <span className="inline-block text-xs sm:text-sm font-medium uppercase tracking-wider text-terracotta mb-2">
          Perguntas Frequentes
        </span>
        <h2 className="font-display text-2xl sm:text-3xl text-green-900 tracking-tight">
          Duvidas sobre {productName}
        </h2>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((item, index) => {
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
                  'flex items-center justify-between w-full px-5 py-4 text-left min-h-[44px]',
                  'text-base font-medium text-green-900',
                  'hover:bg-green-50/50 transition-colors duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-green-500'
                )}
                aria-expanded={isOpen}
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
                className={cn(
                  'overflow-hidden transition-all duration-300 ease-in-out',
                  isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                )}
              >
                <div className="px-5 pb-4">
                  <p className="text-base text-green-800/70 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
