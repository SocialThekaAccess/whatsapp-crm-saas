const cron = require('node-cron');
const subscriptionService = require('../services/subscriptionService');

/**
 * Runs daily at midnight — expires subscriptions whose billing period has ended.
 */
const startSubscriptionJob = () => {
  cron.schedule('0 0 * * *', async () => {
    try {
      const count = await subscriptionService.checkExpiry();
      if (count > 0) console.log(`[SubscriptionJob] Expired ${count} subscription(s)`);
    } catch (err) {
      console.error('[SubscriptionJob] Error:', err.message);
    }
  });

  console.log('[SubscriptionJob] Scheduler started');
};

module.exports = { startSubscriptionJob };
