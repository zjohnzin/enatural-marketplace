/**
 * Yampi API v2 TypeScript interfaces
 *
 * Source: Yampi API docs + backend/lib/yampi-client.js
 * Response envelope: { data: T | T[], meta: { pagination: {...} } }
 * Base URL: https://api.dooki.com.br/v2/{merchantAlias}
 */

// ─── Pagination ──────────────────────────────────────────────────

export interface YampiPaginationLinks {
  previous?: string
  next?: string
}

export interface YampiPagination {
  total: number
  count: number
  per_page: number
  current_page: number
  total_pages: number
  links: YampiPaginationLinks
}

export interface YampiPaginatedResponse<T> {
  data: T[]
  meta: {
    pagination: YampiPagination
  }
}

// ─── Installments ────────────────────────────────────────────────

export interface YampiInstallment {
  quantity: number
  value: number
  total: number
}

// ─── Prices ──────────────────────────────────────────────────────

export interface YampiPrice {
  id: number
  sku_id: number
  price_min: number
  price_max: number
  price_sale: number
  price_discount: number
  installments?: YampiInstallment[]
}

// ─── Images ──────────────────────────────────────────────────────

export interface YampiImage {
  id: number
  product_id: number
  url: string
  order: number
  is_default: boolean
}

// ─── SKUs ────────────────────────────────────────────────────────

export interface YampiSku {
  id: number
  product_id: number
  sku: string
  erp_id: string | null
  barcode: string | null
  price_cost: number
  price_sale: number
  price_discount: number
  prices?: YampiPrice[]
  images?: YampiImage[]
}

// ─── Categories ──────────────────────────────────────────────────

export interface YampiCategory {
  id: number
  name: string
  slug: string
  parent_id: number | null
  order: number
  active: boolean
  children?: YampiCategory[]
}

// ─── Product Badge (CRO-02) ─────────────────────────────────────

export type ProductBadge =
  | 'mais-vendido'
  | 'escolha-1'
  | 'novo'
  | 'oferta'
  | null

// ─── Products ────────────────────────────────────────────────────

export interface YampiProduct {
  id: number
  name: string
  slug: string
  active: boolean
  searchable: boolean
  brand_id: number | null
  description: string
  specifications: string
  video: string | null
  seo_title: string
  seo_description: string
  seo_keywords: string
  canonical_url: string | null
  rating: number
  badge?: ProductBadge
  skus?: YampiSku[]
  images?: YampiImage[]
  categories?: YampiCategory[]
}

// ─── SDK Parameter Types ─────────────────────────────────────────

export interface ListProductsParams {
  page?: number
  limit?: number
  search?: string
  category_id?: number
  include?: string
}

export interface ListCategoriesParams {
  page?: number
  limit?: number
}
