/**
 * Cart Routes
 * Server-side cart management with support for both authenticated
 * users (user_id) and anonymous visitors (session_id via X-Session-ID header).
 *
 * Carts are created lazily on first item add.
 * Anonymous carts can be merged into user carts on login.
 */

const express = require('express');
const router = express.Router();

const { supabaseAdmin } = require('../../lib/supabase');
const { requireAuth, optionalAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

// All cart routes use optional auth — works for both logged-in and anonymous
router.use(optionalAuth);

// ─── Helpers ────────────────────────────────────────────────

/**
 * Extract cart owner identifiers from request.
 * Logged-in users use user_id; anonymous users use X-Session-ID header.
 * @returns {{ userId: string|null, sessionId: string|null }}
 */
const getCartOwner = (req) => {
  const userId = req.user?.id || null;
  const sessionId = !userId ? (req.headers['x-session-id'] || null) : null;
  return { userId, sessionId };
};

/**
 * Find the active cart for a user or session.
 * @returns {object|null} Cart row or null
 */
const findActiveCart = async (userId, sessionId) => {
  let query = supabaseAdmin
    .from('carts')
    .select('*')
    .eq('status', 'active');

  if (userId) {
    query = query.eq('user_id', userId);
  } else if (sessionId) {
    query = query.eq('session_id', sessionId);
  } else {
    return null;
  }

  const { data, error } = await query.maybeSingle();
  if (error) {
    console.error('[cart] findActiveCart error:', error.message);
    return null;
  }
  return data;
};

/**
 * Find or create the active cart for a user or session.
 * @returns {object} Cart row
 */
const getOrCreateCart = async (userId, sessionId) => {
  // Try to find existing active cart
  const existing = await findActiveCart(userId, sessionId);
  if (existing) return existing;

  // Create new cart
  const cartData = {
    status: 'active',
    expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
  };

  if (userId) {
    cartData.user_id = userId;
  } else if (sessionId) {
    cartData.session_id = sessionId;
  } else {
    throw new Error('No user_id or session_id available to create cart');
  }

  const { data, error } = await supabaseAdmin
    .from('carts')
    .insert(cartData)
    .select()
    .single();

  if (error) {
    // Race condition: cart was created between our check and insert
    if (error.code === '23505') {
      const retry = await findActiveCart(userId, sessionId);
      if (retry) return retry;
    }
    throw new Error(`Failed to create cart: ${error.message}`);
  }

  return data;
};

/**
 * Get cart with all items and computed subtotal.
 * @param {string} cartId
 * @returns {object} { cart, items, subtotal, item_count }
 */
const getCartWithItems = async (cartId) => {
  const { data: items, error } = await supabaseAdmin
    .from('cart_items')
    .select('*')
    .eq('cart_id', cartId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('[cart] getCartWithItems error:', error.message);
    return { items: [], subtotal: 0, item_count: 0 };
  }

  const subtotal = (items || []).reduce(
    (sum, item) => sum + item.quantity * parseFloat(item.unit_price),
    0
  );

  const itemCount = (items || []).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return {
    items: items || [],
    subtotal: Math.round(subtotal * 100) / 100,
    item_count: itemCount,
  };
};

/**
 * Touch cart to extend abandoned cart timer.
 * @param {string} cartId
 */
const touchCart = async (cartId) => {
  await supabaseAdmin
    .from('carts')
    .update({
      expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    })
    .eq('id', cartId);
};

// ─── GET /api/cart ──────────────────────────────────────────
// Get the active cart with all items.

router.get('/', async (req, res) => {
  try {
    const { userId, sessionId } = getCartOwner(req);

    if (!userId && !sessionId) {
      return res.json({
        data: { id: null, items: [], subtotal: 0, item_count: 0 },
      });
    }

    const cart = await findActiveCart(userId, sessionId);

    if (!cart) {
      return res.json({
        data: { id: null, items: [], subtotal: 0, item_count: 0 },
      });
    }

    const { items, subtotal, item_count } = await getCartWithItems(cart.id);

    return res.json({
      data: {
        id: cart.id,
        items,
        subtotal,
        item_count,
        created_at: cart.created_at,
        updated_at: cart.updated_at,
      },
    });
  } catch (err) {
    console.error('[cart/get] Error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao buscar carrinho',
    });
  }
});

// ─── GET /api/cart/count ────────────────────────────────────
// Lightweight endpoint for navbar badge — returns only item count.

router.get('/count', async (req, res) => {
  try {
    const { userId, sessionId } = getCartOwner(req);

    if (!userId && !sessionId) {
      return res.json({ count: 0 });
    }

    const cart = await findActiveCart(userId, sessionId);
    if (!cart) {
      return res.json({ count: 0 });
    }

    const { data, error } = await supabaseAdmin
      .from('cart_items')
      .select('quantity')
      .eq('cart_id', cart.id);

    if (error) {
      return res.json({ count: 0 });
    }

    const count = (data || []).reduce((sum, item) => sum + item.quantity, 0);
    return res.json({ count });
  } catch (err) {
    console.error('[cart/count] Error:', err.message);
    return res.json({ count: 0 });
  }
});

// ─── POST /api/cart/items ───────────────────────────────────
// Add an item to the cart. Creates cart if needed.
// If product+sku already exists, increments quantity.

router.post('/items', validate(schemas.addToCart), async (req, res) => {
  try {
    const { userId, sessionId } = getCartOwner(req);

    if (!userId && !sessionId) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Faca login ou envie o header X-Session-ID para usar o carrinho',
      });
    }

    const cart = await getOrCreateCart(userId, sessionId);
    const { product_id, sku_id, quantity, price, product_name, product_image } = req.body;

    // Check if product+sku already in cart
    const { data: existing } = await supabaseAdmin
      .from('cart_items')
      .select('id, quantity')
      .eq('cart_id', cart.id)
      .eq('product_id', product_id)
      .is('sku_id', sku_id || null)
      .maybeSingle();

    let item;

    if (existing) {
      // Update quantity (cap at 99)
      const newQty = Math.min(existing.quantity + quantity, 99);
      const { data, error } = await supabaseAdmin
        .from('cart_items')
        .update({ quantity: newQty, unit_price: price })
        .eq('id', existing.id)
        .select()
        .single();

      if (error) {
        console.error('[cart/addItem] Update error:', error.message);
        return res.status(400).json({
          error: 'cart_error',
          message: 'Erro ao atualizar item no carrinho',
        });
      }
      item = data;
    } else {
      // Insert new item
      const { data, error } = await supabaseAdmin
        .from('cart_items')
        .insert({
          cart_id: cart.id,
          product_id,
          sku_id: sku_id || null,
          quantity,
          unit_price: price,
          product_name,
          product_image: product_image || null,
        })
        .select()
        .single();

      if (error) {
        console.error('[cart/addItem] Insert error:', error.message);
        return res.status(400).json({
          error: 'cart_error',
          message: 'Erro ao adicionar item ao carrinho',
        });
      }
      item = data;
    }

    // Extend abandoned cart timer
    await touchCart(cart.id);

    // Return full updated cart
    const { items, subtotal, item_count } = await getCartWithItems(cart.id);

    return res.status(201).json({
      message: 'Item adicionado ao carrinho',
      data: { id: cart.id, items, subtotal, item_count },
    });
  } catch (err) {
    console.error('[cart/addItem] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao adicionar item ao carrinho',
    });
  }
});

// ─── PUT /api/cart/items/:id ────────────────────────────────
// Update item quantity. If quantity=0, removes the item.

router.put('/items/:id', validate(schemas.updateCartItem), async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const { userId, sessionId } = getCartOwner(req);

    // Find the cart this item belongs to and verify ownership
    const { data: item, error: findError } = await supabaseAdmin
      .from('cart_items')
      .select('id, cart_id, carts!inner(user_id, session_id, status)')
      .eq('id', id)
      .single();

    if (findError || !item) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Item nao encontrado no carrinho',
      });
    }

    // Verify ownership
    const cart = item.carts;
    const isOwner = (userId && cart.user_id === userId) ||
                    (sessionId && cart.session_id === sessionId);

    if (!isOwner || cart.status !== 'active') {
      return res.status(404).json({
        error: 'not_found',
        message: 'Item nao encontrado no carrinho',
      });
    }

    if (quantity === 0) {
      // Remove item
      await supabaseAdmin
        .from('cart_items')
        .delete()
        .eq('id', id);
    } else {
      // Update quantity
      const { error: updateError } = await supabaseAdmin
        .from('cart_items')
        .update({ quantity })
        .eq('id', id);

      if (updateError) {
        console.error('[cart/updateItem] Error:', updateError.message);
        return res.status(400).json({
          error: 'cart_error',
          message: 'Erro ao atualizar quantidade',
        });
      }
    }

    await touchCart(item.cart_id);

    const { items, subtotal, item_count } = await getCartWithItems(item.cart_id);

    return res.json({
      message: quantity === 0 ? 'Item removido do carrinho' : 'Quantidade atualizada',
      data: { id: item.cart_id, items, subtotal, item_count },
    });
  } catch (err) {
    console.error('[cart/updateItem] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao atualizar item do carrinho',
    });
  }
});

// ─── DELETE /api/cart/items/:id ──────────────────────────────
// Remove a single item from the cart.

router.delete('/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, sessionId } = getCartOwner(req);

    // Find item and verify ownership
    const { data: item, error: findError } = await supabaseAdmin
      .from('cart_items')
      .select('id, cart_id, carts!inner(user_id, session_id, status)')
      .eq('id', id)
      .single();

    if (findError || !item) {
      return res.status(404).json({
        error: 'not_found',
        message: 'Item nao encontrado no carrinho',
      });
    }

    const cart = item.carts;
    const isOwner = (userId && cart.user_id === userId) ||
                    (sessionId && cart.session_id === sessionId);

    if (!isOwner || cart.status !== 'active') {
      return res.status(404).json({
        error: 'not_found',
        message: 'Item nao encontrado no carrinho',
      });
    }

    await supabaseAdmin
      .from('cart_items')
      .delete()
      .eq('id', id);

    await touchCart(item.cart_id);

    const { items, subtotal, item_count } = await getCartWithItems(item.cart_id);

    return res.json({
      message: 'Item removido do carrinho',
      data: { id: item.cart_id, items, subtotal, item_count },
    });
  } catch (err) {
    console.error('[cart/deleteItem] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao remover item do carrinho',
    });
  }
});

// ─── DELETE /api/cart ────────────────────────────────────────
// Clear the entire cart (remove all items, mark as abandoned).

router.delete('/', async (req, res) => {
  try {
    const { userId, sessionId } = getCartOwner(req);
    const cart = await findActiveCart(userId, sessionId);

    if (!cart) {
      return res.json({ message: 'Carrinho ja esta vazio' });
    }

    // Delete all items
    await supabaseAdmin
      .from('cart_items')
      .delete()
      .eq('cart_id', cart.id);

    // Mark cart as abandoned
    await supabaseAdmin
      .from('carts')
      .update({ status: 'abandoned' })
      .eq('id', cart.id);

    return res.json({
      message: 'Carrinho limpo com sucesso',
      data: { id: null, items: [], subtotal: 0, item_count: 0 },
    });
  } catch (err) {
    console.error('[cart/clear] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao limpar carrinho',
    });
  }
});

// ─── POST /api/cart/merge ───────────────────────────────────
// Merge an anonymous cart into the logged-in user's cart.
// Called right after login. Requires authentication.

router.post('/merge', async (req, res) => {
  try {
    // This endpoint requires a logged-in user
    if (!req.user) {
      return res.status(401).json({
        error: 'unauthorized',
        message: 'Faca login para mesclar carrinhos',
      });
    }

    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'session_id e obrigatorio',
      });
    }

    // Find the anonymous cart
    const anonCart = await findActiveCart(null, session_id);

    if (!anonCart) {
      // No anonymous cart to merge — just return the user's cart
      const userCart = await findActiveCart(req.user.id, null);
      if (!userCart) {
        return res.json({
          message: 'Nenhum carrinho anonimo encontrado',
          data: { id: null, items: [], subtotal: 0, item_count: 0 },
        });
      }
      const cartData = await getCartWithItems(userCart.id);
      return res.json({
        message: 'Nenhum carrinho anonimo encontrado',
        data: { id: userCart.id, ...cartData },
      });
    }

    // Get anonymous cart items
    const { data: anonItems } = await supabaseAdmin
      .from('cart_items')
      .select('*')
      .eq('cart_id', anonCart.id);

    if (!anonItems || anonItems.length === 0) {
      // Anonymous cart is empty — mark as merged and return user cart
      await supabaseAdmin
        .from('carts')
        .update({ status: 'merged' })
        .eq('id', anonCart.id);

      const userCart = await findActiveCart(req.user.id, null);
      if (!userCart) {
        return res.json({
          message: 'Carrinho anonimo estava vazio',
          data: { id: null, items: [], subtotal: 0, item_count: 0 },
        });
      }
      const cartData = await getCartWithItems(userCart.id);
      return res.json({
        message: 'Carrinho anonimo estava vazio',
        data: { id: userCart.id, ...cartData },
      });
    }

    // Get or create user cart
    const userCart = await getOrCreateCart(req.user.id, null);

    // Get existing user cart items for dedup
    const { data: userItems } = await supabaseAdmin
      .from('cart_items')
      .select('*')
      .eq('cart_id', userCart.id);

    const userItemMap = new Map();
    for (const item of (userItems || [])) {
      const key = `${item.product_id}::${item.sku_id || ''}`;
      userItemMap.set(key, item);
    }

    // Merge each anonymous item
    for (const anonItem of anonItems) {
      const key = `${anonItem.product_id}::${anonItem.sku_id || ''}`;
      const existing = userItemMap.get(key);

      if (existing) {
        // Product exists in both carts — keep the higher quantity
        const mergedQty = Math.min(
          Math.max(existing.quantity, anonItem.quantity),
          99
        );
        // Use the most recent price
        await supabaseAdmin
          .from('cart_items')
          .update({
            quantity: mergedQty,
            unit_price: anonItem.unit_price,
            product_name: anonItem.product_name,
            product_image: anonItem.product_image || existing.product_image,
          })
          .eq('id', existing.id);
      } else {
        // Product only in anonymous cart — move to user cart
        await supabaseAdmin
          .from('cart_items')
          .insert({
            cart_id: userCart.id,
            product_id: anonItem.product_id,
            sku_id: anonItem.sku_id,
            quantity: anonItem.quantity,
            unit_price: anonItem.unit_price,
            product_name: anonItem.product_name,
            product_image: anonItem.product_image,
          });
      }
    }

    // Mark anonymous cart as merged
    await supabaseAdmin
      .from('carts')
      .update({ status: 'merged' })
      .eq('id', anonCart.id);

    // Touch user cart
    await touchCart(userCart.id);

    // Return merged cart
    const { items, subtotal, item_count } = await getCartWithItems(userCart.id);

    return res.json({
      message: 'Carrinhos mesclados com sucesso',
      data: { id: userCart.id, items, subtotal, item_count },
    });
  } catch (err) {
    console.error('[cart/merge] Unexpected error:', err.message);
    return res.status(500).json({
      error: 'internal_error',
      message: 'Erro ao mesclar carrinhos',
    });
  }
});

module.exports = router;
