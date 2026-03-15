/**
 * GET /api/yampi/products/[id]
 *
 * BFF proxy for single product detail.
 * Returns product with SKUs, prices, images, and categories.
 * Caches responses for 5 minutes.
 * Rate-limited to 25 req/min (safety margin for Yampi's 30/min).
 *
 * Next.js 15: params are async -- must use `await params`.
 */

import { NextResponse } from 'next/server'
import { getProduct } from '@/lib/yampi'
import { cache } from '@/lib/cache'
import { rateLimiter } from '@/lib/rate-limiter'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Rate limit check
  if (!rateLimiter.tryConsume()) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }

  const { id } = await params
  const cacheKey = `product:${id}`

  // Check cache (5 min TTL)
  const cached = cache.get(cacheKey)
  if (cached) {
    return NextResponse.json(cached)
  }

  try {
    const data = await getProduct(id)

    if (!data) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    cache.set(cacheKey, data, 5 * 60 * 1000) // 5 min TTL
    return NextResponse.json(data)
  } catch {
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 502 }
    )
  }
}
