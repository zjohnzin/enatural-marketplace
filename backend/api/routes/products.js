/**
 * Products Routes
 * Proxies product data from Yampi API.
 * Adds caching headers and transforms the response for frontend consumption.
 */

const express = require('express');
const router = express.Router();

const { yampiClient } = require('../../lib/yampi-client');

// ─── Helper: Transform Yampi product to frontend format ─────

const transformProduct = (product) => {
  const data = product.data || product;
  const sku = data.skus?.data?.[0] || {};
  const prices = sku.prices?.data || sku.prices || {};
  const images = data.images?.data || [];

  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description || '',
    short_description: data.short_description || '',

    // Price from first SKU
    price: prices.price || prices.sale_price || 0,
    original_price: prices.price_compare || prices.price || 0,
    on_sale: !!(prices.price_compare && prices.price_compare > (prices.price || 0)),

    // Images
    images: images.map((img) => ({
      id: img.id,
      url: img.url || img.src,
      alt: img.alt || data.name,
    })),
    image: images[0]?.url || images[0]?.src || '',

    // Category
    category_id: data.category_id,
    category: data.category?.data?.name || '',

    // SKUs
    skus: (data.skus?.data || []).map((s) => ({
      id: s.id,
      title: s.title,
      sku: s.sku,
      stock: s.quantity_managed ? s.stock : null,
      price: s.prices?.data?.price || s.prices?.price || 0,
      original_price: s.prices?.data?.price_compare || s.prices?.price_compare || 0,
      weight: s.weight,
      width: s.width,
      height: s.height,
      length: s.length,
    })),

    // Meta
    brand: data.brand?.data?.name || '',
    rating: data.rating || 0,
    review_count: data.review_count || 0,
    is_active: data.is_active !== false,
    created_at: data.created_at,
  };
};

// ─── Helper: Transform pagination metadata ──────────────────

const transformPagination = (meta) => {
  const pagination = meta?.pagination || meta || {};
  return {
    page: pagination.current_page || 1,
    per_page: pagination.per_page || 20,
    total: pagination.total || 0,
    total_pages: pagination.total_pages || 1,
  };
};

// ─── GET /api/products ──────────────────────────────────────
// List products with pagination, filtering, and sorting.

router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      search,
      sort,
      order = 'desc',
    } = req.query;

    const params = {
      page,
      limit: Math.min(parseInt(limit) || 20, 100),
      include: 'skus,images,skus.prices',
    };

    if (category) params.category_id = category;
    if (search) params.search = search;
    if (sort) {
      params.sort = sort;
      params.order = order;
    }

    const response = await yampiClient.listProducts(params);

    const products = (response.data || []).map(transformProduct);
    const pagination = transformPagination(response.meta);

    // Cache for 5 minutes on CDN, 1 minute in browser
    res.set('Cache-Control', 'public, s-maxage=300, max-age=60');

    return res.json({
      data: products,
      pagination,
    });
  } catch (err) {
    console.error('[products/list] Error:', err.message);

    if (err.status === 404) {
      return res.json({ data: [], pagination: { page: 1, per_page: 20, total: 0, total_pages: 0 } });
    }

    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar produtos',
    });
  }
});

// ─── GET /api/products/search ───────────────────────────────
// Dedicated search endpoint with suggestions.

router.get('/search', async (req, res) => {
  try {
    const { q, page = 1, limit = 20 } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Termo de busca deve ter ao menos 2 caracteres',
      });
    }

    const response = await yampiClient.searchProducts(q.trim(), {
      page,
      limit: Math.min(parseInt(limit) || 20, 50),
    });

    const products = (response.data || []).map(transformProduct);
    const pagination = transformPagination(response.meta);

    res.set('Cache-Control', 'public, s-maxage=120, max-age=30');

    return res.json({
      query: q.trim(),
      data: products,
      pagination,
    });
  } catch (err) {
    console.error('[products/search] Error:', err.message);
    return res.status(err.status || 500).json({
      error: 'search_error',
      message: 'Erro ao buscar produtos',
    });
  }
});

// ─── GET /api/products/:id ──────────────────────────────────
// Get a single product by ID or slug.

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await yampiClient.getProduct(id);

    if (!response || !response.data) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Produto nao encontrado',
      });
    }

    const product = transformProduct(response);

    // Cache single product for 5 minutes
    res.set('Cache-Control', 'public, s-maxage=300, max-age=60');

    return res.json({ data: product });
  } catch (err) {
    console.error('[products/detail] Error:', err.message);

    if (err.status === 404) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Produto nao encontrado',
      });
    }

    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar produto',
    });
  }
});

// ─── GET /api/products/:id/skus ─────────────────────────────
// Get all SKU variants for a product.

router.get('/:id/skus', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await yampiClient.getProductSkus(id);

    const skus = (response.data || []).map((s) => ({
      id: s.id,
      title: s.title,
      sku: s.sku,
      stock: s.quantity_managed ? s.stock : null,
      price: s.prices?.data?.price || 0,
      original_price: s.prices?.data?.price_compare || 0,
      weight: s.weight,
      dimensions: { width: s.width, height: s.height, length: s.length },
      images: (s.images?.data || []).map((img) => ({ url: img.url || img.src, alt: img.alt })),
    }));

    res.set('Cache-Control', 'public, s-maxage=300, max-age=60');

    return res.json({ data: skus });
  } catch (err) {
    console.error('[products/skus] Error:', err.message);
    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar variantes do produto',
    });
  }
});

module.exports = router;
