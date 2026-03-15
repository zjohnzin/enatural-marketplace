'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface TabItem {
  label: string
  content: string
}

interface TabsProps {
  items: TabItem[]
  className?: string
}

export function Tabs({ items, className }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0)

  if (items.length === 0) return null

  return (
    <div className={cn('w-full', className)}>
      {/* Tab buttons */}
      <div className="flex border-b border-green-100 overflow-x-auto scrollbar-none" role="tablist">
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`tab-panel-${index}`}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'px-4 lg:px-6 py-3 text-sm lg:text-base font-medium whitespace-nowrap transition-all duration-200 border-b-2 -mb-px min-h-[44px]',
              activeIndex === index
                ? 'border-green-600 text-green-900 font-semibold'
                : 'border-transparent text-green-700/60 hover:text-green-700 hover:border-green-200'
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab content -- safe: content comes from our own static data files (product-details.ts), not user input */}
      <div
        id={`tab-panel-${activeIndex}`}
        role="tabpanel"
        className="pt-6 pb-2"
      >
        <div
          className="prose prose-green max-w-none text-green-800/80 leading-relaxed
            [&_table]:w-full [&_table]:border-collapse [&_table]:text-sm
            [&_thead]:bg-green-50 [&_thead_th]:px-4 [&_thead_th]:py-2.5 [&_thead_th]:text-left [&_thead_th]:text-green-900 [&_thead_th]:font-semibold
            [&_tbody_tr]:border-b [&_tbody_tr]:border-green-100
            [&_tbody_td]:px-4 [&_tbody_td]:py-2.5 [&_tbody_td]:text-green-800/70
            [&_tfoot]:bg-cream-dark [&_tfoot_td]:px-4 [&_tfoot_td]:py-2 [&_tfoot_td]:text-xs [&_tfoot_td]:text-green-700/50 [&_tfoot_td]:italic
            [&_strong]:text-green-900 [&_strong]:font-semibold
            [&_em]:text-green-700/60"
          dangerouslySetInnerHTML={{ __html: items[activeIndex].content }}
        />
      </div>
    </div>
  )
}
