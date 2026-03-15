/**
 * GET /api/yampi/products
 *
 * BFF proxy for product listing.
 * Supports query params: page, limit, search, category_id
 * Caches responses for 5 minutes.
 * Rate-limited to 25 req/min (safety margin for Yampi's 30/min).
 */

import { NextRequest, NextResponse } from 'next/server'
import { getProducts } from '@/lib/yampi'
import { cache } from '@/lib/cache'
import { rateLimiter } from '@/lib/rate-limiter'

export async function GET(request: NextRequest) {
  // Rate limit check
  if (!rateLimiter.tryConsume()) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }

  const { searchParams } = request.nextUrl
  const cacheKey = `products:${searchParams.toString()}`

  // Check cache (5 min TTL)
  const cached = cache.get(cacheKey)
  if (cached) {
    return NextResponse.json(cached)
  }

  try {
    const page = Number(searchParams.get('page')) || 1
    const limit = Number(searchParams.get('limit')) || 20
    const search = searchParams.get('search') || undefined
    const categoryId = searchParams.get('category_id')
      ? Number(searchParams.get('category_id'))
      : undefined

    const data = await getProducts({ page, limit, search, category_id: categoryId })

    cache.set(cacheKey, data, 5 * 60 * 1000) // 5 min TTL
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 502 }
    )
  }
}
