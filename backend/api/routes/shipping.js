/**
 * Shipping Routes
 * Calculates shipping options by proxying to Yampi's logistics API.
 * Supports both authenticated and anonymous users.
 */

const express = require('express');
const router = express.Router();

const { yampiClient } = require('../../lib/yampi-client');
const { optionalAuth } = require('../../lib/auth-middleware');
const { validate, schemas } = require('../../lib/validators');

router.use(optionalAuth);

// ─── Helper: Transform Yampi shipping option ────────────────

const transformShippingOption = (option) => {
  return {
    id: option.id || option.service_id || option.name,
    carrier: option.carrier || option.company?.name || '',
    service: option.name || option.service || '',
    price: parseFloat(option.price || option.cost || 0),
    original_price: parseFloat(option.original_price || option.price || 0),
    estimated_days: option.days || option.delivery_time || option.estimated_days || 0,
    delivery_date: option.delivery_date || null,
    is_free: parseFloat(option.price || option.cost || 0) === 0,
    description: option.description || '',
  };
};

// ─── POST /api/checkout/shipping ────────────────────────────
// Calculate shipping options for a given CEP and cart items.

router.post('/', validate(schemas.shippingCalc), async (req, res) => {
  try {
    const { zipcode, items } = req.body;

    const response = await yampiClient.calculateShipping({
      zipcode,
      items: items.map((item) => ({
        sku_id: item.sku_id,
        quantity: item.quantity,
      })),
    });

    // Yampi returns shipping options in different formats depending on config
    const rawOptions = response.data || response.shipping_options || response || [];

    // Normalize to array
    const optionsArray = Array.isArray(rawOptions)
      ? rawOptions
      : Object.values(rawOptions);

    const options = optionsArray
      .map(transformShippingOption)
      .filter((opt) => opt.carrier || opt.service) // Remove empty entries
      .sort((a, b) => a.price - b.price);          // Cheapest first

    // Check for free shipping threshold (configurable, default R$150)
    const FREE_SHIPPING_THRESHOLD = parseFloat(process.env.FREE_SHIPPING_THRESHOLD || '150');

    return res.json({
      data: options,
      meta: {
        zipcode,
        free_shipping_threshold: FREE_SHIPPING_THRESHOLD,
        item_count: items.reduce((sum, i) => sum + i.quantity, 0),
      },
    });
  } catch (err) {
    console.error('[shipping/calculate] Error:', err.message);

    // Yampi returns 422 for invalid CEP
    if (err.status === 422) {
      return res.status(400).json({
        error: 'invalid_zipcode',
        message: 'CEP invalido ou nao atendido',
      });
    }

    // Yampi returns 404 when no shipping options available
    if (err.status === 404) {
      return res.json({
        data: [],
        meta: {
          zipcode: req.body.zipcode,
          message: 'Nenhuma opcao de frete disponivel para este CEP',
        },
      });
    }

    return res.status(err.status || 500).json({
      error: 'shipping_error',
      message: 'Erro ao calcular frete',
    });
  }
});

module.exports = router;
