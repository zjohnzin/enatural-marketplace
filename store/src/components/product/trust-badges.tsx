interface TrustBadgesProps {
  showFreeShipping?: boolean
}

export function TrustBadges({ showFreeShipping = false }: TrustBadgesProps) {
  const badges = [
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      label: 'Compra Segura',
    },
    {
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: 'Garantia 30 dias',
    },
  ]

  if (showFreeShipping) {
    badges.push({
      icon: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      label: 'Portes Grátis',
    })
  }

  return (
    <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap py-3">
      {badges.map((badge) => (
        <div
          key={badge.label}
          className="flex items-center gap-1.5 text-green-600"
        >
          {badge.icon}
          <span className="text-xs sm:text-sm font-medium">{badge.label}</span>
        </div>
      ))}
    </div>
  )
}
