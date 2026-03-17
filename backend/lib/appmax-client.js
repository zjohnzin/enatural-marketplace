/**
 * Appmax API Client
 * Wraps all communication with the Appmax payment gateway.
 *
 * Auth: access-token is sent in the REQUEST BODY (not headers).
 * Sandbox: https://homolog.sandboxappmax.com.br/api/v3
 * Production: https://admin.appmax.com.br/api/v3
 *
 * Flow: Create Customer -> Create Order -> Process Payment
 */

class AppmaxClient {
  constructor() {
    const isSandbox = process.env.NODE_ENV !== 'production';

    this.accessToken = isSandbox
      ? process.env.APPMAX_SANDBOX_TOKEN
      : process.env.APPMAX_ACCESS_TOKEN;

    this.baseUrl = isSandbox
      ? (process.env.APPMAX_SANDBOX_URL || 'https://homolog.sandboxappmax.com.br/api/v3')
      : (process.env.APPMAX_API_URL || 'https://admin.appmax.com.br/api/v3');

    if (!this.accessToken) {
      console.warn('[AppmaxClient] Missing access token — payment calls will fail');
    }
  }

  /**
   * Internal request wrapper. Appmax expects access-token in the body.
   * @param {string} endpoint - e.g. '/customer', '/order', '/payment/credit-card'
   * @param {object} options - { method, body }
   * @returns {Promise<object>} Parsed JSON response
   */
  async _request(endpoint, options = {}) {
    const { method = 'POST', body = {} } = options;
    const url = `${this.baseUrl}${endpoint}`;

    // Inject access-token into the body for all requests
    const payload = { ...body, 'access-token': this.accessToken };

    const fetchOptions = {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    };

    try {
      const response = await fetch(url, fetchOptions);

      const data = await response.json();

      if (!response.ok) {
        const error = new Error(`Appmax API error: ${response.status} - ${data.message || response.statusText}`);
        error.status = response.status;
        error.data = data;
        throw error;
      }

      return data;
    } catch (err) {
      if (err.status) throw err;
      console.error(`[AppmaxClient] Network error on ${method} ${endpoint}:`, err.message);
      throw new Error(`Appmax API unavailable: ${err.message}`);
    }
  }

  // ─── Customer ─────────────────────────────────────────────

  /**
   * Create or update a customer in Appmax.
   * @param {object} customer - { firstname, lastname, email, telephone, cpf }
   * @returns {Promise<object>} { data: { id, ... } }
   */
  async createCustomer(customer) {
    return this._request('/customer', { body: customer });
  }

  // ─── Order ────────────────────────────────────────────────

  /**
   * Create an order in Appmax.
   * @param {object} order - { customer_id, products: [{ sku, name, qty, price }], shipping }
   * @returns {Promise<object>} { data: { id, ... } }
   */
  async createOrder(order) {
    return this._request('/order', { body: order });
  }

  // ─── Payments ─────────────────────────────────────────────

  /**
   * Process credit card payment.
   * @param {object} payment - { order_id, card_token or card data, installments, ... }
   */
  async payWithCreditCard(payment) {
    return this._request('/payment/credit-card', { body: payment });
  }

  /**
   * Process PIX payment.
   * @param {object} payment - { order_id, pix data }
   * @returns QR code and payment info
   */
  async payWithPix(payment) {
    return this._request('/payment/pix', { body: payment });
  }

  /**
   * Generate boleto payment.
   * @param {object} payment - { order_id, boleto data }
   * @returns Boleto URL and barcode
   */
  async payWithBoleto(payment) {
    return this._request('/payment/boleto', { body: payment });
  }

  // ─── Tokenization ─────────────────────────────────────────

  /**
   * Tokenize a credit card for secure storage.
   * @param {object} cardData - { card_number, card_cvv, card_month, card_year, card_holder }
   * @returns {Promise<object>} { data: { token } }
   */
  async tokenizeCard(cardData) {
    return this._request('/tokenize/card', { body: cardData });
  }

  // ─── Upsell ───────────────────────────────────────────────

  /**
   * Process a one-click upsell using the hash from a previous credit card payment.
   * Hash is valid for 24 hours.
   * @param {object} upsellData - { hash, order_id, products }
   */
  async processUpsell(upsellData) {
    return this._request('/payment/credit-card', { body: upsellData });
  }

  // ─── Refund ───────────────────────────────────────────────

  /**
   * Refund an order (total or partial).
   * @param {object} refundData - { order_id, refund_type: 'total'|'partial', amount? }
   */
  async refund(refundData) {
    return this._request('/refund', { body: refundData });
  }

  // ─── Delivery Tracking ────────────────────────────────────

  /**
   * Update delivery tracking code for an order.
   * @param {object} trackingData - { order_id, tracking_code, carrier }
   */
  async updateTracking(trackingData) {
    return this._request('/order/delivery-tracking-code', { body: trackingData });
  }
}

// Singleton instance
const appmaxClient = new AppmaxClient();

module.exports = { appmaxClient, AppmaxClient };
