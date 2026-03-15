import type { ProductBenefit } from '@/data/product-details'

// ─── Dynamic Lucide-like icon map ──────────────────────────────

const iconPaths: Record<string, string> = {
  flame: 'M12 12c2-2.96 0-7-1-8 0 3.038-1.773 4.741-3 6-1.226 1.26-2 3.24-2 5a6 6 0 1012 0c0-1.532-1.056-3.16-2-4-1.07 2-2 3-4 3z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  zap: 'M13 2L3 14h9l-1 10 10-12h-9l1-10z',
  heart: 'M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z',
  leaf: 'M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z',
  droplets: 'M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z M16.7 20.3c2.92 0 5.3-2.42 5.3-5.37 0-1.54-.76-2.99-2.27-4.22-1.51-1.24-2.6-2.77-3.03-4.71-.43 1.94-1.52 3.47-3.03 4.71-1.51 1.23-2.27 2.68-2.27 4.22 0 2.95 2.38 5.37 5.3 5.37z',
}

function BenefitIcon({ name }: { name: string }) {
  const path = iconPaths[name]
  if (!path) {
    // Fallback: generic star icon
    return (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    )
  }

  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

// ─── ProductBenefits Component ─────────────────────────────────

interface ProductBenefitsProps {
  benefits: ProductBenefit[]
  disclaimer: string
}

export function ProductBenefits({ benefits, disclaimer }: ProductBenefitsProps) {
  return (
    <div className="w-full">
      {/* Benefits Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
        {benefits.map((benefit) => (
          <div
            key={benefit.title}
            className="flex flex-col items-center text-center p-4 bg-white rounded-[--radius-lg] border border-green-50"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="w-12 h-12 rounded-full bg-green-50 text-green-700 flex items-center justify-center mb-3">
              <BenefitIcon name={benefit.icon} />
            </div>
            <h4 className="font-display text-sm lg:text-base font-semibold text-green-900 mb-1">
              {benefit.title}
            </h4>
            <p className="text-xs lg:text-sm text-green-800/60 leading-relaxed">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>

      {/* ANVISA Disclaimer (TRUST-04) */}
      <p className="mt-5 text-xs italic text-green-700/50 text-center max-w-2xl mx-auto leading-relaxed">
        {disclaimer}
      </p>
    </div>
  )
}
