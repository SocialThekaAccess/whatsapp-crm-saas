const express = require('express');
const router = express.Router();
const crmController = require('../controllers/crmController');
const { protect } = require('../middleware/authMiddleware');
const { requireWorkspace } = require('../middleware/tenantMiddleware');

router.use(protect, requireWorkspace);

// Leads
router.get('/leads', crmController.getLeads);
router.post('/leads', crmController.createLead);
router.get('/leads/:id', crmController.getLeadById);
router.put('/leads/:id', crmController.updateLead);
router.delete('/leads/:id', crmController.deleteLead);

// Tasks
router.get('/tasks', crmController.getTasks);
router.post('/tasks', crmController.createTask);
router.put('/tasks/:id', crmController.updateTask);

module.exports = router;
