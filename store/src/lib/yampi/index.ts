/**
 * Yampi SDK - Smart export layer
 *
 * Switches between mock data and real Yampi API based on
 * YAMPI_USE_MOCKS environment variable.
 *
 * Default: mock data (YAMPI_USE_MOCKS !== 'false')
 * Real API: set YAMPI_USE_MOCKS=false in .env.local
 */

import { YampiClient } from './client'
import { getMockProducts, getMockProduct, getMockCategories } from './mock-data'
import type {
  YampiProduct,
  YampiCategory,
  YampiPaginatedResponse,
  ListProductsParams,
} from './types'

const useMocks = process.env.YAMPI_USE_MOCKS !== 'false'

// Lazy-initialized client (only created when mocks are disabled)
let client: YampiClient | null = null
function getClient(): YampiClient {
  if (!client) {
    client = new YampiClient()
  }
  return client
}

/**
 * Fetch paginated product list.
 * Supports search, category filtering, and pagination.
 */
export async function getProducts(
  params?: ListProductsParams
): Promise<YampiPaginatedResponse<YampiProduct>> {
  if (useMocks) return getMockProducts(params)
  return getClient().listProducts(params)
}

/**
 * Fetch a single product by ID or slug.
 * Returns full product with SKUs, prices, images, and categories.
 */
export async function getProduct(
  idOrSlug: string | number
): Promise<{ data: YampiProduct } | null> {
  if (useMocks) return getMockProduct(idOrSlug)
  return getClient().getProduct(idOrSlug)
}

/**
 * Fetch all categories.
 */
export async function getCategories(): Promise<
  YampiPaginatedResponse<YampiCategory>
> {
  if (useMocks) return getMockCategories()
  return getClient().listCategories()
}

// Re-export types for convenience
export type { YampiProduct, YampiCategory, YampiPaginatedResponse }
export type { YampiSku, YampiPrice, YampiImage, YampiInstallment } from './types'
