const env = require('../../config/env');

// Lazy singleton — only instantiates when keys exist
let instance = null;
const getRazorpay = () => {
  if (instance) return instance;
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) return null;
  const Razorpay = require('razorpay');
  instance = new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET });
  return instance;
};

module.exports = { getRazorpay };
