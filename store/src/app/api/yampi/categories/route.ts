/**
 * GET /api/yampi/categories
 *
 * BFF proxy for category listing.
 * Caches responses for 30 minutes (categories change rarely).
 * Rate-limited to 25 req/min (safety margin for Yampi's 30/min).
 */

import { NextResponse } from 'next/server'
import { getCategories } from '@/lib/yampi'
import { cache } from '@/lib/cache'
import { rateLimiter } from '@/lib/rate-limiter'

export async function GET() {
  // Rate limit check
  if (!rateLimiter.tryConsume()) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }

  const cacheKey = 'categories:all'

  // Check cache (30 min TTL)
  const cached = cache.get(cacheKey)
  if (cached) {
    return NextResponse.json(cached)
  }

  try {
    const data = await getCategories()

    cache.set(cacheKey, data, 30 * 60 * 1000) // 30 min TTL
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 502 }
    )
  }
}
