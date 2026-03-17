/**
 * Yampi API Client
 * Wraps all communication with the Yampi e-commerce platform.
 * Base URL: https://api.dooki.com.br/v2/{merchantAlias}
 * Auth: User-Token + User-Secret-Key headers on every request.
 */

const YAMPI_BASE = 'https://api.dooki.com.br/v2';

class YampiClient {
  constructor() {
    this.merchantAlias = process.env.YAMPI_MERCHANT_ALIAS;
    this.userToken = process.env.YAMPI_USER_TOKEN;
    this.userSecretKey = process.env.YAMPI_USER_SECRET_KEY;

    if (!this.merchantAlias || !this.userToken || !this.userSecretKey) {
      console.error('[YampiClient] Missing YAMPI_MERCHANT_ALIAS, YAMPI_USER_TOKEN, or YAMPI_USER_SECRET_KEY');
    }

    this.baseUrl = `${YAMPI_BASE}/${this.merchantAlias}`;
  }

  /**
   * Internal fetch wrapper with auth headers and error handling.
   * @param {string} endpoint - Path relative to merchant base (e.g. '/catalog/products')
   * @param {object} options - Fetch options (method, body, etc.)
   * @returns {Promise<object>} Parsed JSON response
   */
  async _request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const { method = 'GET', body, params } = options;

    // Build query string from params object
    const queryString = params
      ? '?' + new URLSearchParams(params).toString()
      : '';

    const fetchOptions = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'User-Token': this.userToken,
        'User-Secret-Key': this.userSecretKey,
      },
    };

    if (body && method !== 'GET') {
      fetchOptions.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${url}${queryString}`, fetchOptions);

      if (!response.ok) {
        const errorBody = await response.text();
        const error = new Error(`Yampi API error: ${response.status} ${response.statusText}`);
        error.status = response.status;
        error.body = errorBody;
        throw error;
      }

      // Some endpoints return 204 No Content
      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (err) {
      if (err.status) throw err; // Re-throw API errors
      console.error(`[YampiClient] Network error on ${method} ${endpoint}:`, err.message);
      throw new Error(`Yampi API unavailable: ${err.message}`);
    }
  }

  // ─── Catalog / Products ───────────────────────────────────

  /**
   * List products with pagination and includes.
   * @param {object} params - Query params: page, limit, include, search, etc.
   */
  async listProducts(params = {}) {
    const defaults = { include: 'skus,images', limit: 20 };
    return this._request('/catalog/products', { params: { ...defaults, ...params } });
  }

  /**
   * Get a single product by ID or slug.
   * @param {string|number} idOrSlug
   */
  async getProduct(idOrSlug) {
    return this._request(`/catalog/products/${idOrSlug}`, {
      params: { include: 'skus,images,skus.prices' },
    });
  }

  /**
   * Search products by keyword.
   * @param {string} query - Search term
   * @param {object} params - Additional query params
   */
  async searchProducts(query, params = {}) {
    return this._request('/catalog/products', {
      params: { search: query, include: 'skus,images', ...params },
    });
  }

  // ─── Categories ───────────────────────────────────────────

  async listCategories(params = {}) {
    return this._request('/catalog/categories', { params });
  }

  async getCategory(id) {
    return this._request(`/catalog/categories/${id}`);
  }

  // ─── SKUs / Inventory ─────────────────────────────────────

  async getProductSkus(productId) {
    return this._request(`/catalog/products/${productId}/skus`, {
      params: { include: 'prices,images' },
    });
  }

  // ─── Customers ────────────────────────────────────────────

  async createCustomer(data) {
    return this._request('/customers', { method: 'POST', body: data });
  }

  async getCustomer(id) {
    return this._request(`/customers/${id}`);
  }

  async updateCustomer(id, data) {
    return this._request(`/customers/${id}`, { method: 'PUT', body: data });
  }

  // ─── Orders ───────────────────────────────────────────────

  async createOrder(data) {
    return this._request('/orders', { method: 'POST', body: data });
  }

  async getOrder(id) {
    return this._request(`/orders/${id}`, {
      params: { include: 'items,customer,transactions' },
    });
  }

  async listOrders(params = {}) {
    return this._request('/orders', { params });
  }

  async updateOrderStatus(orderId, statusId) {
    return this._request(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: { status_id: statusId },
    });
  }

  // ─── Shipping / Logistics ─────────────────────────────────

  /**
   * Calculate shipping options for a given ZIP code and cart items.
   * @param {object} data - { zipcode, items: [{ sku_id, quantity }] }
   */
  async calculateShipping(data) {
    return this._request('/shipping/calculate', { method: 'POST', body: data });
  }

  // ─── Prices ───────────────────────────────────────────────

  async getSkuPrices(productId, skuId) {
    return this._request(`/catalog/products/${productId}/skus/${skuId}/prices`);
  }
}

// Singleton instance
const yampiClient = new YampiClient();

module.exports = { yampiClient, YampiClient };
