/**
 * Sellers Routes
 * Marketplace multi-seller management: public storefront listing,
 * seller registration, dashboard, and product catalog management.
 *
 * Endpoints:
 *   GET    /                → List approved sellers (public, paginated)
 *   GET    /dashboard       → Seller dashboard stats (seller-only)
 *   GET    /products        → List seller's products (seller-only)
 *   POST   /register        → Register as a seller (authenticated)
 *   POST   /products        → Add product to seller catalog (seller-only)
 *   PUT    /products/:id    → Update seller product status (seller-only)
 *   DELETE /products/:id    → Remove product from catalog (seller-only)
 *   GET    /:slug           → Get seller public profile by slug (public)
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, requireSeller } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// ─── Constants ──────────────────────────────────────────────

/** Public-facing fields for seller list and profile */
const SELLER_PUBLIC_FIELDS = `
  id,
  company_name,
  slug,
  description,
  logo_url,
  banner_url,
  total_products,
  average_rating,
  created_at
`;

/** Allowed sort columns for seller listing */
const SELLER_SORT_COLUMNS = {
  company_name: 'company_name',
  created_at: 'created_at',
  total_products: 'total_products',
  average_rating: 'average_rating',
};

/** Allowed sort columns for seller products listing */
const PRODUCT_SORT_COLUMNS = {
  created_at: 'created_at',
  updated_at: 'updated_at',
  status: 'status',
  product_id: 'product_id',
};

/** Valid statuses for seller product updates */
const PRODUCT_STATUSES = ['active', 'inactive'];

// ─── Helpers ────────────────────────────────────────────────

/**
 * Fetch the seller record for the authenticated user.
 * @param {string} userId - The authenticated user's ID
 * @returns {{ data: object|null, error: object|null }}
 */
const getSellerByUserId = async (userId) => {
  return supabaseAdmin
    .from('sellers')
    .select('*')
    .eq('user_id', userId)
    .single();
};

/**
 * Build pagination metadata from count and params.
 * @param {number} total - Total row count
 * @param {number} page - Current page number
 * @param {number} limit - Items per page
 * @returns {{ page: number, limit: number, total: number, total_pages: number }}
 */
const buildPagination = (total, page, limit) => ({
  page,
  limit,
  total,
  total_pages: Math.ceil(total / limit) || 1,
});

// ─── GET / ──────────────────────────────────────────────────
// List approved sellers (public). Paginated and sortable.

router.get('/', validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { page, limit, sort, order } = req.query;

    const offset = (page - 1) * limit;
    const sortCol = SELLER_SORT_COLUMNS[sort] || 'created_at';
    const ascending = order === 'asc';

    const { data: sellers, error, count } = await supabaseAdmin
      .from('sellers')
      .select(SELLER_PUBLIC_FIELDS, { count: 'exact' })
      .eq('status', 'approved')
      .order(sortCol, { ascending })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('[sellers] List query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar vendedores',
      });
    }

    res.set('Cache-Control', 'public, s-maxage=120, max-age=60');

    return res.json({
      data: sellers || [],
      pagination: buildPagination(count || 0, page, limit),
    });
  } catch (err) {
    console.error('[sellers] Unexpected list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar vendedores',
    });
  }
});

// ─── GET /dashboard ─────────────────────────────────────────
// Seller dashboard stats. Returns aggregated metrics and recent orders.

router.get('/dashboard', requireAuth, requireSeller, async (req, res) => {
  try {
    const { data: seller, error: sellerError } = await getSellerByUserId(req.user.id);

    if (sellerError || !seller) {
      console.error('[sellers/dashboard] Seller lookup error:', sellerError?.message);
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil de vendedor nao encontrado',
      });
    }

    // Fetch recent orders that contain this seller's products
    const { data: recentOrders, error: ordersError } = await supabaseAdmin
      .from('orders')
      .select('id, order_number, status, total, created_at')
      .eq('seller_id', seller.id)
      .order('created_at', { ascending: false })
      .limit(10);

    if (ordersError) {
      console.error('[sellers/dashboard] Recent orders error:', ordersError.message);
      // Non-fatal — continue without recent orders
    }

    return res.json({
      data: {
        status: seller.status,
        total_products: seller.total_products,
        total_orders: seller.total_orders,
        total_revenue: seller.total_revenue,
        average_rating: seller.average_rating,
        commission_rate: seller.commission_rate,
        company_name: seller.company_name,
        slug: seller.slug,
        logo_url: seller.logo_url,
        created_at: seller.created_at,
        recent_orders: recentOrders || [],
      },
    });
  } catch (err) {
    console.error('[sellers/dashboard] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar dados do painel',
    });
  }
});

// ─── GET /products ──────────────────────────────────────────
// List seller's own products from seller_products table. Paginated.

router.get('/products', requireAuth, requireSeller, validate(schemas.pagination, 'query'), async (req, res) => {
  try {
    const { data: seller, error: sellerError } = await getSellerByUserId(req.user.id);

    if (sellerError || !seller) {
      console.error('[sellers/products] Seller lookup error:', sellerError?.message);
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil de vendedor nao encontrado',
      });
    }

    const { page, limit, sort, order } = req.query;

    const offset = (page - 1) * limit;
    const sortCol = PRODUCT_SORT_COLUMNS[sort] || 'created_at';
    const ascending = order === 'asc';

    const { data: products, error, count } = await supabaseAdmin
      .from('seller_products')
      .select('*', { count: 'exact' })
      .eq('seller_id', seller.id)
      .order(sortCol, { ascending })
      .range(offset, offset + limit - 1);

    if (error) {
      console.error('[sellers/products] List query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar produtos',
      });
    }

    return res.json({
      data: products || [],
      pagination: buildPagination(count || 0, page, limit),
    });
  } catch (err) {
    console.error('[sellers/products] Unexpected list error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar produtos',
    });
  }
});

// ─── POST /register ─────────────────────────────────────────
// Register as a seller. User must be a customer (not already a seller).
// Creates seller with status = 'pending' awaiting admin approval.

router.post('/register', requireAuth, validate(schemas.sellerRegistration), async (req, res) => {
  try {
    const userId = req.user.id;

    // Check user's current role — must be 'customer'
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (profileError) {
      console.error('[sellers/register] Profile lookup error:', profileError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao verificar perfil do usuario',
      });
    }

    if (!profile || profile.role !== 'customer') {
      return res.status(409).json({
        error: 'already_seller',
        message: 'Voce ja esta registrado como vendedor ou administrador',
      });
    }

    // Check if the user already has a seller record (any status)
    const { data: existingSeller } = await supabaseAdmin
      .from('sellers')
      .select('id, status')
      .eq('user_id', userId)
      .maybeSingle();

    if (existingSeller) {
      return res.status(409).json({
        error: 'already_registered',
        message: 'Voce ja possui um cadastro de vendedor',
        status: existingSeller.status,
      });
    }

    // Extract and flatten address from request body
    const { company_name, cnpj, description, phone, email, address } = req.body;

    const { data: seller, error: insertError } = await supabaseAdmin
      .from('sellers')
      .insert({
        user_id: userId,
        company_name,
        cnpj,
        description: description || null,
        phone,
        email,
        street: address.street,
        number: address.number,
        complement: address.complement || null,
        neighborhood: address.neighborhood,
        city: address.city,
        state: address.state,
        zipcode: address.zipcode,
        status: 'pending',
      })
      .select()
      .single();

    if (insertError) {
      // Unique constraint on CNPJ
      if (insertError.code === '23505') {
        return res.status(409).json({
          error: 'cnpj_taken',
          message: 'Este CNPJ ja esta cadastrado por outro vendedor',
        });
      }

      console.error('[sellers/register] Insert error:', insertError.message);
      return res.status(400).json({
        error: 'registration_error',
        message: 'Erro ao registrar vendedor',
      });
    }

    return res.status(201).json({
      message: 'Cadastro de vendedor enviado para aprovacao',
      data: {
        id: seller.id,
        company_name: seller.company_name,
        slug: seller.slug,
        status: seller.status,
        created_at: seller.created_at,
      },
    });
  } catch (err) {
    console.error('[sellers/register] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao registrar vendedor',
    });
  }
});

// ─── POST /products ─────────────────────────────────────────
// Add a product to the seller's catalog.
// Checks that the product isn't already claimed by another seller.

router.post('/products', requireAuth, requireSeller, async (req, res) => {
  try {
    const { data: seller, error: sellerError } = await getSellerByUserId(req.user.id);

    if (sellerError || !seller) {
      console.error('[sellers/products] Seller lookup error:', sellerError?.message);
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil de vendedor nao encontrado',
      });
    }

    const { product_id, yampi_product_id } = req.body;

    if (!product_id) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'O campo product_id e obrigatorio',
      });
    }

    // Check if product is already claimed by any seller
    const { data: existingProduct } = await supabaseAdmin
      .from('seller_products')
      .select('id, seller_id')
      .eq('product_id', product_id)
      .maybeSingle();

    if (existingProduct) {
      if (existingProduct.seller_id === seller.id) {
        return res.status(409).json({
          error: 'already_added',
          message: 'Este produto ja esta no seu catalogo',
        });
      }

      return res.status(409).json({
        error: 'product_claimed',
        message: 'Este produto ja pertence a outro vendedor',
      });
    }

    const { data: product, error: insertError } = await supabaseAdmin
      .from('seller_products')
      .insert({
        seller_id: seller.id,
        product_id,
        yampi_product_id: yampi_product_id || null,
        status: 'active',
      })
      .select()
      .single();

    if (insertError) {
      // Unique constraint on product_id
      if (insertError.code === '23505') {
        return res.status(409).json({
          error: 'product_claimed',
          message: 'Este produto ja pertence a outro vendedor',
        });
      }

      console.error('[sellers/products] Insert error:', insertError.message);
      return res.status(400).json({
        error: 'create_error',
        message: 'Erro ao adicionar produto ao catalogo',
      });
    }

    return res.status(201).json({
      message: 'Produto adicionado ao catalogo com sucesso',
      data: product,
    });
  } catch (err) {
    console.error('[sellers/products] Unexpected create error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao adicionar produto ao catalogo',
    });
  }
});

// ─── PUT /products/:id ──────────────────────────────────────
// Update seller product status (active/inactive). Only own products.

router.put('/products/:id', requireAuth, requireSeller, async (req, res) => {
  try {
    const { id } = req.params;

    const { data: seller, error: sellerError } = await getSellerByUserId(req.user.id);

    if (sellerError || !seller) {
      console.error('[sellers/products] Seller lookup error:', sellerError?.message);
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil de vendedor nao encontrado',
      });
    }

    // Find the product and verify ownership
    const { data: existing, error: findError } = await supabaseAdmin
      .from('seller_products')
      .select('*')
      .eq('id', id)
      .eq('seller_id', seller.id)
      .maybeSingle();

    if (findError) {
      console.error('[sellers/products] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar produto',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Produto nao encontrado no seu catalogo',
      });
    }

    // Validate status
    const { status } = req.body;

    if (!status || !PRODUCT_STATUSES.includes(status)) {
      return res.status(400).json({
        error: 'validation_error',
        message: `Status invalido. Valores permitidos: ${PRODUCT_STATUSES.join(', ')}`,
      });
    }

    const { data: updated, error: updateError } = await supabaseAdmin
      .from('seller_products')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (updateError) {
      console.error('[sellers/products] Update error:', updateError.message);
      return res.status(400).json({
        error: 'update_error',
        message: 'Erro ao atualizar produto',
      });
    }

    return res.json({
      message: 'Produto atualizado com sucesso',
      data: updated,
    });
  } catch (err) {
    console.error('[sellers/products] Unexpected update error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar produto',
    });
  }
});

// ─── DELETE /products/:id ───────────────────────────────────
// Remove a product from the seller's catalog. Only own products.

router.delete('/products/:id', requireAuth, requireSeller, async (req, res) => {
  try {
    const { id } = req.params;

    const { data: seller, error: sellerError } = await getSellerByUserId(req.user.id);

    if (sellerError || !seller) {
      console.error('[sellers/products] Seller lookup error:', sellerError?.message);
      return res.status(404).json({
        error: 'not_found',
        message: 'Perfil de vendedor nao encontrado',
      });
    }

    // Find and verify ownership before deleting
    const { data: existing, error: findError } = await supabaseAdmin
      .from('seller_products')
      .select('id')
      .eq('id', id)
      .eq('seller_id', seller.id)
      .maybeSingle();

    if (findError) {
      console.error('[sellers/products] Find error:', findError.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar produto',
      });
    }

    if (!existing) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Produto nao encontrado no seu catalogo',
      });
    }

    const { error: deleteError } = await supabaseAdmin
      .from('seller_products')
      .delete()
      .eq('id', id);

    if (deleteError) {
      console.error('[sellers/products] Delete error:', deleteError.message);
      return res.status(500).json({
        error: 'delete_error',
        message: 'Erro ao remover produto do catalogo',
      });
    }

    return res.status(204).send();
  } catch (err) {
    console.error('[sellers/products] Unexpected delete error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao remover produto do catalogo',
    });
  }
});

// ─── GET /:slug ─────────────────────────────────────────────
// Get seller public profile by slug. Only approved sellers.
// NOTE: This route must come AFTER all named routes (dashboard,
// products, register) to avoid slug collisions.

router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;

    const { data: seller, error } = await supabaseAdmin
      .from('sellers')
      .select(SELLER_PUBLIC_FIELDS)
      .eq('slug', slug)
      .eq('status', 'approved')
      .maybeSingle();

    if (error) {
      console.error('[sellers/profile] Query error:', error.message);
      return res.status(500).json({
        error: 'internal_error',
        message: 'Erro ao buscar perfil do vendedor',
      });
    }

    if (!seller) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Vendedor nao encontrado',
      });
    }

    // Count active products for this seller
    const { count: activeProducts, error: countError } = await supabaseAdmin
      .from('seller_products')
      .select('id', { count: 'exact', head: true })
      .eq('seller_id', seller.id)
      .eq('status', 'active');

    if (countError) {
      console.error('[sellers/profile] Active products count error:', countError.message);
      // Non-fatal — continue without count
    }

    res.set('Cache-Control', 'public, s-maxage=120, max-age=60');

    return res.json({
      data: {
        ...seller,
        active_products: activeProducts ?? seller.total_products,
      },
    });
  } catch (err) {
    console.error('[sellers/profile] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar perfil do vendedor',
    });
  }
});

module.exports = router;
