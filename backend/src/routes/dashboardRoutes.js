const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

router.get('/stats', dashboardController.getStats);
router.get('/recent-activity', dashboardController.getRecentActivity);
router.get('/chart', dashboardController.getChartData);

module.exports = router;
