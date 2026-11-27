const express = require('express');
const router = express.Router();
const { handleWebhook } = require('../integrations/payments/paymentWebhook');

// Raw body needed for Razorpay signature verification
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

module.exports = router;
