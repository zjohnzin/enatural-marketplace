/**
 * Yampi API Client (TypeScript)
 *
 * Typed wrapper around Yampi REST API v2.
 * Base URL: https://api.dooki.com.br/v2/{merchantAlias}
 * Auth: User-Token + User-Secret-Key headers on every request.
 *
 * Reference: backend/lib/yampi-client.js (existing JS client)
 */

import type {
  YampiPaginatedResponse,
  YampiProduct,
  YampiSku,
  YampiCategory,
  ListProductsParams,
  ListCategoriesParams,
} from './types'

const YAMPI_BASE = 'https://api.dooki.com.br/v2'

export class YampiClient {
  private baseUrl: string
  private userToken: string
  private userSecretKey: string

  constructor() {
    const alias = process.env.YAMPI_MERCHANT_ALIAS
    const token = process.env.YAMPI_USER_TOKEN
    const secret = process.env.YAMPI_USER_SECRET_KEY

    if (!alias || !token || !secret) {
      console.warn(
        '[YampiClient] Missing YAMPI_MERCHANT_ALIAS, YAMPI_USER_TOKEN, or YAMPI_USER_SECRET_KEY -- use YAMPI_USE_MOCKS=true for development'
      )
    }

    this.baseUrl = `${YAMPI_BASE}/${alias || ''}`
    this.userToken = token || ''
    this.userSecretKey = secret || ''
  }

  /**
   * Internal fetch wrapper with auth headers and error handling.
   */
  private async request<T>(
    endpoint: string,
    params?: Record<string, string>
  ): Promise<T> {
    const queryString = params
      ? '?' + new URLSearchParams(params).toString()
      : ''

    const url = `${this.baseUrl}${endpoint}${queryString}`

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'User-Token': this.userToken,
          'User-Secret-Key': this.userSecretKey,
        },
      })

      if (!response.ok) {
        const errorBody = await response.text()
        const error = new Error(
          `Yampi API error: ${response.status} ${response.statusText}`
        )
        ;(error as Error & { status: number; body: string }).status =
          response.status
        ;(error as Error & { status: number; body: string }).body = errorBody
        throw error
      }

      // Some endpoints return 204 No Content
      if (response.status === 204) {
        return null as T
      }

      return (await response.json()) as T
    } catch (err) {
      if (err instanceof Error && 'status' in err) throw err
      const message = err instanceof Error ? err.message : String(err)
      console.error(
        `[YampiClient] Network error on GET ${endpoint}:`,
        message
      )
      throw new Error(`Yampi API unavailable: ${message}`)
    }
  }

  /**
   * Convert typed params to string Record for URLSearchParams.
   */
  private toStringParams(
    params: Record<string, unknown>
  ): Record<string, string> {
    const result: Record<string, string> = {}
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        result[key] = String(value)
      }
    }
    return result
  }

  // ─── Catalog / Products ───────────────────────────────────

  /**
   * List products with pagination and includes.
   */
  async listProducts(
    params?: ListProductsParams
  ): Promise<YampiPaginatedResponse<YampiProduct>> {
    const defaults = { include: 'skus,images', limit: 20 }
    const merged = { ...defaults, ...params }
    return this.request<YampiPaginatedResponse<YampiProduct>>(
      '/catalog/products',
      this.toStringParams(merged)
    )
  }

  /**
   * Get a single product by ID or slug.
   */
  async getProduct(
    idOrSlug: string | number
  ): Promise<{ data: YampiProduct }> {
    return this.request<{ data: YampiProduct }>(
      `/catalog/products/${idOrSlug}`,
      { include: 'skus,images,skus.prices,categories' }
    )
  }

  // ─── Categories ───────────────────────────────────────────

  /**
   * List categories with pagination.
   */
  async listCategories(
    params?: ListCategoriesParams
  ): Promise<YampiPaginatedResponse<YampiCategory>> {
    return this.request<YampiPaginatedResponse<YampiCategory>>(
      '/catalog/categories',
      params ? this.toStringParams({ ...params }) : undefined
    )
  }

  // ─── SKUs / Inventory ─────────────────────────────────────

  /**
   * List SKUs for a specific product.
   */
  async getProductSkus(
    productId: number
  ): Promise<YampiPaginatedResponse<YampiSku>> {
    return this.request<YampiPaginatedResponse<YampiSku>>(
      `/catalog/products/${productId}/skus`,
      { include: 'prices,images' }
    )
  }
}
