/**
 * POST /api/yampi/coupon/validate
 *
 * BFF proxy route for coupon validation.
 * Accepts { code: string } in JSON body.
 *
 * Mock mode (default): accepts test coupons BEMVINDO10, FRETE50.
 * Real mode: proxies to Yampi API promotions/coupons endpoint.
 *
 * Rate-limited to 25 req/min (shared with other Yampi routes).
 */

import { NextRequest, NextResponse } from 'next/server'
import { rateLimiter } from '@/lib/rate-limiter'

const useMocks = process.env.YAMPI_USE_MOCKS !== 'false'

// Known test coupons for mock mode
const MOCK_COUPONS: Record<
  string,
  { discount: number; type: 'percentage' | 'fixed' }
> = {
  BEMVINDO10: { discount: 10, type: 'percentage' },
  FRETE50: { discount: 50, type: 'fixed' },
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
    const body = await request.json()
    const code = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : ''

    if (!code) {
      return NextResponse.json(
        { valid: false, error: 'Codigo do cupao e obrigatorio' },
        { status: 400 }
      )
    }

    // ─── Mock Mode ──────────────────────────────────────────
    if (useMocks) {
      const mock = MOCK_COUPONS[code]
      if (mock) {
        return NextResponse.json({
          valid: true,
          code,
          discount: mock.discount,
          type: mock.type,
        })
      }
      return NextResponse.json({
        valid: false,
        error: 'Cupao invalido',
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

    const yampiRes = await fetch(
      `https://api.dooki.com.br/v2/${alias}/promotions/coupons?search=${encodeURIComponent(code)}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    )

    if (!yampiRes.ok) {
      return NextResponse.json(
        { valid: false, error: 'Erro ao validar cupao' },
        { status: 502 }
      )
    }

    const data = await yampiRes.json()
    const coupon = data?.data?.[0]

    if (!coupon || !coupon.active) {
      return NextResponse.json({ valid: false, error: 'Cupao invalido' })
    }

    return NextResponse.json({
      valid: true,
      code: coupon.code,
      discount: coupon.value,
      type: coupon.type === 'percentage' ? 'percentage' : 'fixed',
    })
  } catch {
    return NextResponse.json(
      { error: 'Failed to validate coupon' },
      { status: 502 }
    )
  }
}
