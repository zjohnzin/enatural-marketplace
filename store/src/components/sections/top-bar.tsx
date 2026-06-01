export function TopBar() {
  return (
    <div className="bg-green-900 text-green-100 py-2" role="banner">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center gap-6 sm:gap-10 overflow-x-auto scrollbar-none text-xs sm:text-sm whitespace-nowrap">
          <span className="flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0 text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <strong className="font-medium">Portes gratis</strong> acima de R$150
          </span>
          <span className="hidden xs:flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0 text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <path d="M2 10h20" />
            </svg>
            <strong className="font-medium">5% OFF</strong> em pagamentos seguros
          </span>
          <span className="flex items-center gap-1.5 shrink-0">
            <svg
              className="w-4 h-4 shrink-0 text-green-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <strong className="font-medium">Compra 100% segura</strong>
          </span>
        </div>
      </div>
    </div>
  )
}
