const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');
const { checkSubscription } = require('../middleware/subscriptionMiddleware');

router.use(protect, requireWorkspace, checkSubscription);

router.get('/conversations', chatController.getConversations);
router.get('/conversations/:conversationId/messages', chatController.getMessages);
router.post('/conversations/:conversationId/messages', chatController.sendMessage);
router.put('/conversations/:conversationId/assign', chatController.assignConversation);
router.put('/conversations/:conversationId/status', chatController.updateStatus);

module.exports = router;
