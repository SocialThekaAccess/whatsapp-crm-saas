const express = require('express');
const router = express.Router();
const flowController = require('../controllers/flowController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

router.get('/', flowController.getAll);
router.post('/', flowController.create);
router.get('/:id', flowController.getById);
router.put('/:id', flowController.update);
router.delete('/:id', flowController.remove);
router.post('/:id/toggle', flowController.toggle);

module.exports = router;
