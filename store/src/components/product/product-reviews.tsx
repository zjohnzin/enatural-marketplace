import type { Review } from '@/data/reviews'

// ─── Star Icons ────────────────────────────────────────────────

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`w-4 h-4 ${filled ? 'text-earth-500' : 'text-green-100'}`}
      fill="currentColor"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < rating} />
      ))}
    </div>
  )
}

// ─── Star Distribution ─────────────────────────────────────────

function StarDistribution({ reviews }: { reviews: Review[] }) {
  const total = reviews.length
  const distribution = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }))

  return (
    <div className="space-y-1.5 w-full max-w-xs">
      {distribution.map(({ star, count }) => {
        const percent = total > 0 ? (count / total) * 100 : 0
        return (
          <div key={star} className="flex items-center gap-2 text-sm">
            <span className="w-3 text-green-800/60 text-right">{star}</span>
            <StarIcon filled />
            <div className="flex-1 h-2 bg-green-50 rounded-full overflow-hidden">
              <div
                className="h-full bg-earth-500 rounded-full transition-all duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="w-5 text-xs text-green-700/50 text-right">{count}</span>
          </div>
        )
      })}
    </div>
  )
}

// ─── Review Card ───────────────────────────────────────────────

function ReviewCard({ review }: { review: Review }) {
  const initials = review.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const formattedDate = new Date(review.date).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div
      className="bg-white rounded-[--radius-lg] p-5 border border-green-50"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-green-100 text-green-700 flex items-center justify-center shrink-0 text-sm font-semibold">
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          {/* Name + Location */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-green-900 text-sm">
              {review.name}
            </span>
            <span className="text-xs text-green-700/50">
              {review.city}, {review.state}
            </span>
          </div>

          {/* Stars + Date */}
          <div className="flex items-center gap-3 mt-1">
            <StarRow rating={review.rating} />
            <span className="text-xs text-green-700/40">{formattedDate}</span>
          </div>

          {/* Testimonial */}
          <p className="mt-3 text-sm text-green-800/70 leading-relaxed">
            {review.text}
          </p>
        </div>
      </div>
    </div>
  )
}

// ─── ProductReviews Component ──────────────────────────────────

interface ProductReviewsProps {
  reviews: Review[]
  averageRating: number
}

export function ProductReviews({ reviews, averageRating }: ProductReviewsProps) {
  if (reviews.length === 0) return null

  return (
    <div className="w-full">
      {/* Rating Summary */}
      <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 p-5 bg-cream-dark rounded-[--radius-lg]">
        {/* Big Rating Number */}
        <div className="flex flex-col items-center">
          <span className="text-5xl font-bold text-green-900 font-body">
            {averageRating.toFixed(1)}
          </span>
          <StarRow rating={Math.round(averageRating)} />
          <span className="text-xs text-green-700/50 mt-1">
            {reviews.length} {reviews.length === 1 ? 'avaliacao' : 'avaliacoes'}
          </span>
        </div>

        {/* Star Distribution Bars */}
        <StarDistribution reviews={reviews} />
      </div>

      {/* Review Cards */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  )
}
