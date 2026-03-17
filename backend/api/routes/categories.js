/**
 * Categories Routes
 * Proxies category data from Yampi API.
 */

const express = require('express');
const router = express.Router();

const { yampiClient } = require('../../lib/yampi-client');

// ─── Helper: Transform Yampi category ───────────────────────

const transformCategory = (category) => {
  const data = category.data || category;
  return {
    id: data.id,
    name: data.name,
    slug: data.slug,
    description: data.description || '',
    image: data.image?.url || data.image || '',
    parent_id: data.parent_id || null,
    product_count: data.products_count || 0,
    is_active: data.is_active !== false,
    position: data.position || 0,
  };
};

// ─── GET /api/categories ────────────────────────────────────
// List all categories.

router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 50, parent_id } = req.query;

    const params = {
      page,
      limit: Math.min(parseInt(limit) || 50, 100),
    };

    if (parent_id) params.parent_id = parent_id;

    const response = await yampiClient.listCategories(params);
    const categories = (response.data || []).map(transformCategory);

    // Cache categories for 30 minutes (they rarely change)
    res.set('Cache-Control', 'public, s-maxage=1800, max-age=300');

    return res.json({
      data: categories,
    });
  } catch (err) {
    console.error('[categories/list] Error:', err.message);
    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar categorias',
    });
  }
});

// ─── GET /api/categories/:id ────────────────────────────────
// Get a single category by ID.

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await yampiClient.getCategory(id);

    if (!response || !response.data) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Categoria nao encontrada',
      });
    }

    const category = transformCategory(response);

    res.set('Cache-Control', 'public, s-maxage=1800, max-age=300');

    return res.json({ data: category });
  } catch (err) {
    console.error('[categories/detail] Error:', err.message);

    if (err.status === 404) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Categoria nao encontrada',
      });
    }

    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar categoria',
    });
  }
});

// ─── GET /api/categories/:id/products ───────────────────────
// List products in a category (convenience endpoint).

router.get('/:id/products', async (req, res) => {
  try {
    const { id } = req.params;
    const { page = 1, limit = 20, sort, order = 'desc' } = req.query;

    const params = {
      category_id: id,
      page,
      limit: Math.min(parseInt(limit) || 20, 100),
      include: 'skus,images,skus.prices',
    };

    if (sort) {
      params.sort = sort;
      params.order = order;
    }

    const response = await yampiClient.listProducts(params);
    const products = (response.data || []).map((p) => {
      const sku = p.skus?.data?.[0] || {};
      const prices = sku.prices?.data || sku.prices || {};
      const images = p.images?.data || [];

      return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: prices.price || prices.sale_price || 0,
        original_price: prices.price_compare || prices.price || 0,
        on_sale: !!(prices.price_compare && prices.price_compare > (prices.price || 0)),
        image: images[0]?.url || images[0]?.src || '',
        rating: p.rating || 0,
        review_count: p.review_count || 0,
      };
    });

    const pagination = response.meta?.pagination || {};

    res.set('Cache-Control', 'public, s-maxage=300, max-age=60');

    return res.json({
      data: products,
      pagination: {
        page: pagination.current_page || 1,
        per_page: pagination.per_page || 20,
        total: pagination.total || 0,
        total_pages: pagination.total_pages || 1,
      },
    });
  } catch (err) {
    console.error('[categories/products] Error:', err.message);
    return res.status(err.status || 500).json({
      error: 'fetch_error',
      message: 'Erro ao buscar produtos da categoria',
    });
  }
});

module.exports = router;
