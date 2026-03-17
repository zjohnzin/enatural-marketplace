/**
 * Input Validators
 * Joi-based validation schemas for all API endpoints.
 * Returns Express middleware that validates req.body / req.query / req.params.
 */

const Joi = require('joi');

// ─── Helper: Create validation middleware ───────────────────

/**
 * Create an Express middleware that validates the request.
 * @param {Joi.ObjectSchema} schema - Joi schema
 * @param {'body'|'query'|'params'} source - Where to validate
 * @returns Express middleware
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const messages = error.details.map((d) => d.message);
      return res.status(400).json({
        error: 'validation_error',
        message: 'Dados invalidos',
        details: messages,
      });
    }

    // Replace with sanitized values
    req[source] = value;
    next();
  };
};

// ─── Common Rules ───────────────────────────────────────────

const cpfRegex = /^\d{11}$/;
const cepRegex = /^\d{8}$/;
const phoneRegex = /^\d{10,11}$/;

// ─── Auth Schemas ───────────────────────────────────────────

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(128).required(),
  full_name: Joi.string().min(2).max(200).required(),
  cpf: Joi.string().pattern(cpfRegex).required()
    .messages({ 'string.pattern.base': 'CPF deve conter 11 digitos numericos' }),
  phone: Joi.string().pattern(phoneRegex).optional()
    .messages({ 'string.pattern.base': 'Telefone deve conter 10 ou 11 digitos' }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

// ─── Address Schemas ────────────────────────────────────────

const addressSchema = Joi.object({
  label: Joi.string().max(50).optional().default('Principal'),
  street: Joi.string().max(200).required(),
  number: Joi.string().max(20).required(),
  complement: Joi.string().max(100).allow('').optional(),
  neighborhood: Joi.string().max(100).required(),
  city: Joi.string().max(100).required(),
  state: Joi.string().length(2).uppercase().required(),
  zipcode: Joi.string().pattern(cepRegex).required()
    .messages({ 'string.pattern.base': 'CEP deve conter 8 digitos numericos' }),
  is_default: Joi.boolean().optional().default(false),
});

// ─── Cart Schemas ───────────────────────────────────────────

const addToCartSchema = Joi.object({
  product_id: Joi.string().required(),
  sku_id: Joi.string().allow(null).optional(),
  quantity: Joi.number().integer().min(1).max(99).required(),
  price: Joi.number().positive().required(),
  product_name: Joi.string().max(300).required(),
  product_image: Joi.string().uri().allow('').optional(),
});

const updateCartItemSchema = Joi.object({
  quantity: Joi.number().integer().min(0).max(99).required(),
});

// ─── Checkout Schemas ───────────────────────────────────────

const shippingCalcSchema = Joi.object({
  zipcode: Joi.string().pattern(cepRegex).required(),
  items: Joi.array().items(
    Joi.object({
      sku_id: Joi.string().required(),
      quantity: Joi.number().integer().min(1).required(),
    })
  ).min(1).required(),
});

const checkoutPaymentSchema = Joi.object({
  payment_method: Joi.string().valid('credit_card', 'pix', 'boleto').required(),
  address_id: Joi.string().uuid().required(),
  shipping_option_id: Joi.string().required(),

  // Credit card fields (required if payment_method = credit_card)
  card_token: Joi.string().when('payment_method', {
    is: 'credit_card',
    then: Joi.required(),
    otherwise: Joi.forbidden(),
  }),
  installments: Joi.number().integer().min(1).max(12).when('payment_method', {
    is: 'credit_card',
    then: Joi.optional().default(1),
    otherwise: Joi.forbidden(),
  }),
});

// ─── Review Schemas ─────────────────────────────────────────

const reviewSchema = Joi.object({
  product_id: Joi.string().required(),
  rating: Joi.number().integer().min(1).max(5).required(),
  title: Joi.string().max(200).optional(),
  comment: Joi.string().max(2000).optional(),
});

// ─── Newsletter Schema ──────────────────────────────────────

const newsletterSchema = Joi.object({
  email: Joi.string().email().required(),
  name: Joi.string().max(200).optional(),
  lgpd_consent: Joi.boolean().valid(true).required()
    .messages({ 'any.only': 'Consentimento LGPD e obrigatorio' }),
});

// ─── Seller Registration Schema ─────────────────────────────

const sellerRegistrationSchema = Joi.object({
  company_name: Joi.string().max(200).required(),
  cnpj: Joi.string().pattern(/^\d{14}$/).required()
    .messages({ 'string.pattern.base': 'CNPJ deve conter 14 digitos numericos' }),
  description: Joi.string().max(2000).optional(),
  phone: Joi.string().pattern(phoneRegex).required(),
  email: Joi.string().email().required(),
  address: addressSchema.required(),
});

// ─── Blog Schemas ───────────────────────────────────────────

const blogPostSchema = Joi.object({
  title: Joi.string().max(300).required(),
  slug: Joi.string().max(300).pattern(/^[a-z0-9-]+$/).required(),
  excerpt: Joi.string().max(500).optional(),
  content: Joi.string().required(),
  cover_image: Joi.string().uri().allow('').optional(),
  category_id: Joi.string().uuid().allow(null).optional(),
  status: Joi.string().valid('draft', 'published').optional().default('draft'),
  tags: Joi.array().items(Joi.string().max(50)).max(10).optional(),
});

// ─── Pagination Query Schema ────────────────────────────────

const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).optional().default(1),
  limit: Joi.number().integer().min(1).max(100).optional().default(20),
  sort: Joi.string().max(50).optional(),
  order: Joi.string().valid('asc', 'desc').optional().default('desc'),
});

// ─── Exports ────────────────────────────────────────────────

module.exports = {
  validate,
  schemas: {
    register: registerSchema,
    login: loginSchema,
    address: addressSchema,
    addToCart: addToCartSchema,
    updateCartItem: updateCartItemSchema,
    shippingCalc: shippingCalcSchema,
    checkoutPayment: checkoutPaymentSchema,
    review: reviewSchema,
    newsletter: newsletterSchema,
    sellerRegistration: sellerRegistrationSchema,
    blogPost: blogPostSchema,
    pagination: paginationSchema,
  },
};
