const Razorpay = require('razorpay');
const crypto = require('crypto');
const env = require('../config/env');

const razorpay = new Razorpay({
  key_id: env.RAZORPAY_KEY_ID,
  key_secret: env.RAZORPAY_KEY_SECRET,
});

const paymentService = {
  createOrder: async (amountInPaise, notes = {}) => {
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      notes,
    });
    return order;
  },

  verifySignature: (orderId, paymentId, signature) => {
    const body = `${orderId}|${paymentId}`;
    const expected = crypto
      .createHmac('sha256', env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');
    return expected === signature;
  },

  verifyWebhookSignature: (body, signature) => {
    const expected = crypto
      .createHmac('sha256', env.RAZORPAY_WEBHOOK_SECRET)
      .update(body)
      .digest('hex');
    return expected === signature;
  },

  fetchPayment: async (paymentId) => {
    return razorpay.payments.fetch(paymentId);
  },
};

module.exports = paymentService;
