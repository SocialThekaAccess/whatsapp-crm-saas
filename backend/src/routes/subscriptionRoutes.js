const express = require('express');
const router = express.Router();
const subscriptionController = require('../controllers/subscriptionController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

router.get('/plans', subscriptionController.getPlans);
router.get('/current', subscriptionController.getCurrent);
router.post('/order', subscriptionController.createOrder);
router.post('/verify', subscriptionController.verifyPayment);
router.post('/cancel', subscriptionController.cancel);
router.get('/invoices', subscriptionController.getInvoices);

module.exports = router;
