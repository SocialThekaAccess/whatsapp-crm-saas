const express = require('express');
const router = express.Router();
const webhookController = require('./webhookController');

// WhatsApp webhook verification (GET)
router.get('/', webhookController.verify);

// Incoming messages (POST)
router.post('/', webhookController.receive);

module.exports = router;
