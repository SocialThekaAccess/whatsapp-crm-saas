const cron = require('node-cron');
const automationService = require('../services/automationService');

/**
 * Runs every hour — sends reminders for overdue tasks.
 */
const startFollowupJob = () => {
  cron.schedule('0 * * * *', async () => {
    try {
      console.log('[FollowupJob] Processing overdue tasks...');
      await automationService.processOverdueTasks();
    } catch (err) {
      console.error('[FollowupJob] Error:', err.message);
    }
  });

  console.log('[FollowupJob] Scheduler started');
};

module.exports = { startFollowupJob };
