export function TopBar() {
  return (
    <div className="bg-green-900 text-green-100 py-2" role="banner">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center gap-6 sm:gap-10 overflow-x-auto scrollbar-none text-xs sm:text-sm whitespace-nowrap">
          <span className="flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            Frete gratis acima de R$150
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            5% OFF no PIX
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 22c4-4 8-7.5 8-12a8 8 0 10-16 0c0 4.5 4 8 8 12z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            100% Produtos Naturais
          </span>
        </div>
      </div>
    </div>
  )
}
