const express = require('express');
const router = express.Router();
const workspaceController = require('../controllers/workspaceController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

router.get('/current', workspaceController.getCurrent);
router.put('/current', workspaceController.update);
router.put('/current/whatsapp', workspaceController.updateWhatsAppConfig);
router.get('/current/members', workspaceController.getMembers);
router.post('/current/members', workspaceController.inviteMember);
router.delete('/current/members/:userId', workspaceController.removeMember);

module.exports = router;
