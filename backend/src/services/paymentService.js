const crypto = require('crypto');
const env = require('../config/env');

// Lazy-load Razorpay only when keys are available
let _razorpay = null;
const getRazorpay = () => {
  if (_razorpay) return _razorpay;
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    throw new Error('Razorpay keys not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET.');
  }
  const Razorpay = require('razorpay');
  _razorpay = new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET });
  return _razorpay;
};

const paymentService = {
  createOrder: async (amountInPaise, notes = {}) => {
    const order = await getRazorpay().orders.create({ amount: amountInPaise, currency: 'INR', notes });
    return order;
  },

  verifySignature: (orderId, paymentId, signature) => {
    const body = `${orderId}|${paymentId}`;
    const expected = crypto.createHmac('sha256', env.RAZORPAY_KEY_SECRET).update(body).digest('hex');
    return expected === signature;
  },

  verifyWebhookSignature: (body, signature) => {
    const expected = crypto.createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET).update(body).digest('hex');
    return expected === signature;
  },

  fetchPayment: async (paymentId) => getRazorpay().payments.fetch(paymentId),
};

module.exports = paymentService;
