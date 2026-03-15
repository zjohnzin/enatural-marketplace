/**
 * In-memory TTL Cache
 *
 * Simple Map-based cache with per-entry expiry timestamps.
 * No Redis, no external dependencies (per CONTEXT.md decision).
 *
 * Note: On Vercel serverless, cache resets on cold starts.
 * This is acceptable -- cache is a performance optimization,
 * not a correctness requirement.
 */

interface CacheEntry<T> {
  data: T
  expiry: number
}

class TTLCache {
  private store = new Map<string, CacheEntry<unknown>>()

  /**
   * Get cached value by key.
   * Returns null if not found or expired (auto-deletes expired entries).
   */
  get<T>(key: string): T | null {
    const entry = this.store.get(key) as CacheEntry<T> | undefined
    if (!entry) return null
    if (Date.now() > entry.expiry) {
      this.store.delete(key)
      return null
    }
    return entry.data
  }

  /**
   * Store a value with TTL in milliseconds.
   */
  set<T>(key: string, data: T, ttlMs: number): void {
    this.store.set(key, { data, expiry: Date.now() + ttlMs })
  }

  /**
   * Invalidate cache entries.
   * - No args: clears all entries
   * - With prefix string: clears keys starting with that prefix
   */
  invalidate(prefix?: string): void {
    if (!prefix) {
      this.store.clear()
      return
    }
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.store.delete(key)
      }
    }
  }

  /**
   * Get the number of entries currently in the cache.
   */
  get size(): number {
    return this.store.size
  }
}

/** Singleton cache instance shared across all BFF routes */
export const cache = new TTLCache()
