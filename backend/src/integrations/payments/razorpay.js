const Razorpay = require('razorpay');
const env = require('../../config/env');

const razorpayInstance = new Razorpay({
  key_id: env.RAZORPAY_KEY_ID,
  key_secret: env.RAZORPAY_KEY_SECRET,
});

module.exports = razorpayInstance;
