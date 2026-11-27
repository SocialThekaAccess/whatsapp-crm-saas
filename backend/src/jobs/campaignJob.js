const cron = require('node-cron');
const Campaign = require('../models/Campaign');
const campaignService = require('../services/campaignService');

/**
 * Runs every minute — picks up campaigns scheduled in the past that are still in 'scheduled' status.
 */
const startCampaignJob = () => {
  cron.schedule('* * * * *', async () => {
    try {
      const due = await Campaign.find({
        status: 'scheduled',
        scheduledAt: { $lte: new Date() },
      });

      for (const campaign of due) {
        console.log(`[CampaignJob] Launching campaign: ${campaign.name}`);
        await campaignService.launch(campaign, campaign.workspace);
      }
    } catch (err) {
      console.error('[CampaignJob] Error:', err.message);
    }
  });

  console.log('[CampaignJob] Scheduler started');
};

module.exports = { startCampaignJob };
