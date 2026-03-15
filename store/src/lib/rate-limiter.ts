/**
 * Token Bucket Rate Limiter
 *
 * Controls outbound requests to Yampi API.
 * Yampi's limit: 30 req/min for catalog/products endpoints.
 * Safety margin: 25 tokens/min (per CONTEXT.md decision).
 *
 * Algorithm: Tokens refill over time. Each request consumes a token.
 * When bucket is empty, requests are rejected (return false).
 */

class TokenBucket {
  private tokens: number
  private lastRefill: number

  constructor(
    private maxTokens: number = 25,
    private refillRate: number = 25,
    private refillIntervalMs: number = 60_000
  ) {
    this.tokens = maxTokens
    this.lastRefill = Date.now()
  }

  /**
   * Attempt to consume tokens from the bucket.
   * Returns true if tokens were consumed, false if bucket is empty.
   */
  tryConsume(count: number = 1): boolean {
    this.refill()
    if (this.tokens >= count) {
      this.tokens -= count
      return true
    }
    return false
  }

  /**
   * Refill tokens based on elapsed time since last refill.
   */
  private refill(): void {
    const now = Date.now()
    const elapsed = now - this.lastRefill
    const tokensToAdd = Math.floor(
      (elapsed / this.refillIntervalMs) * this.refillRate
    )
    if (tokensToAdd > 0) {
      this.tokens = Math.min(this.maxTokens, this.tokens + tokensToAdd)
      this.lastRefill = now
    }
  }

  /**
   * Get the current number of available tokens (for debugging).
   */
  get availableTokens(): number {
    this.refill()
    return this.tokens
  }
}

/** Singleton rate limiter: 25 tokens/min (safety margin below Yampi's 30/min) */
export const rateLimiter = new TokenBucket(25, 25, 60_000)
