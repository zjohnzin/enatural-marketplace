/**
 * POST /api/yampi/checkout
 *
 * BFF proxy route for generating Yampi checkout URL.
 * Accepts { items: [{sku_id, quantity}], coupon?: string, utm?: Record<string,string> }
 *
 * Mock mode (default): returns a placeholder checkout URL.
 * Real mode: creates cart via Yampi API and returns checkout_direct_url.
 *
 * Rate-limited to 25 req/min (shared with other Yampi routes).
 */

import { NextRequest, NextResponse } from 'next/server'
import { rateLimiter } from '@/lib/rate-limiter'

const useMocks = process.env.YAMPI_USE_MOCKS !== 'false'

interface CheckoutItem {
  sku_id: number
  quantity: number
}

interface CheckoutBody {
  items: CheckoutItem[]
  coupon?: string
  utm?: Record<string, string>
}

export async function POST(request: NextRequest) {
  // Rate limit check
  if (!rateLimiter.tryConsume()) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429 }
    )
  }

  try {
    const body: CheckoutBody = await request.json()

    if (!body?.items || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Items array is required and must not be empty' },
        { status: 400 }
      )
    }

    // Validate each item has sku_id and quantity
    for (const item of body.items) {
      if (!item.sku_id || !item.quantity || item.quantity < 1) {
        return NextResponse.json(
          { error: 'Each item must have sku_id and quantity >= 1' },
          { status: 400 }
        )
      }
    }

    // ─── Mock Mode ──────────────────────────────────────────
    if (useMocks) {
      const params = new URLSearchParams()
      params.set('mock', 'true')
      if (body.coupon) params.set('coupon', body.coupon)

      // Append UTM params
      if (body.utm) {
        for (const [key, value] of Object.entries(body.utm)) {
          params.set(key, value)
        }
      }

      return NextResponse.json({
        checkout_url: `https://ge-natural.checkout.yampi.com.br/cart?${params.toString()}`,
      })
    }

    // ─── Real Mode ──────────────────────────────────────────
    const alias = process.env.YAMPI_ALIAS
    const token = process.env.YAMPI_TOKEN

    if (!alias || !token) {
      return NextResponse.json(
        { error: 'Yampi credentials not configured' },
        { status: 500 }
      )
    }

    // Build Yampi cart creation payload
    const yampiPayload = {
      items: body.items.map((item) => ({
        sku_id: item.sku_id,
        quantity: item.quantity,
      })),
      ...(body.coupon ? { coupon: body.coupon } : {}),
    }

    const yampiRes = await fetch(
      `https://api.dooki.com.br/v2/${alias}/carts`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(yampiPayload),
      }
    )

    if (!yampiRes.ok) {
      return NextResponse.json(
        { error: 'Failed to create checkout' },
        { status: 502 }
      )
    }

    const data = await yampiRes.json()
    let checkoutUrl = data?.data?.checkout_direct_url || data?.data?.checkout_url

    if (!checkoutUrl) {
      return NextResponse.json(
        { error: 'No checkout URL returned from Yampi' },
        { status: 502 }
      )
    }

    // Append UTM params to checkout URL
    if (body.utm && Object.keys(body.utm).length > 0) {
      const separator = checkoutUrl.includes('?') ? '&' : '?'
      const utmString = Object.entries(body.utm)
        .map(
          ([key, value]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
        )
        .join('&')
      checkoutUrl = `${checkoutUrl}${separator}${utmString}`
    }

    return NextResponse.json({ checkout_url: checkoutUrl })
  } catch {
    return NextResponse.json(
      { error: 'Failed to create checkout' },
      { status: 502 }
    )
  }
}
