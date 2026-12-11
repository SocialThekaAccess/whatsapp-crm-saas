const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaignController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

router.get('/', campaignController.getAll);
router.post('/', campaignController.create);
router.get('/:id', campaignController.getById);
router.put('/:id', campaignController.update);
router.delete('/:id', campaignController.remove);
router.post('/:id/launch', campaignController.launch);
router.post('/:id/pause', campaignController.pause);

module.exports = router;
