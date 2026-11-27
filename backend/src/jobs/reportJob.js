const cron = require('node-cron');
const Usage = require('../models/Usage');
const Message = require('../models/Message');
const Workspace = require('../models/Workspace');

/**
 * Runs daily at 1 AM — aggregates previous day's usage per workspace.
 */
const startReportJob = () => {
  cron.schedule('0 1 * * *', async () => {
    try {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const start = new Date(yesterday.setHours(0, 0, 0, 0));
      const end = new Date(yesterday.setHours(23, 59, 59, 999));
      const period = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}`;

      const workspaces = await Workspace.find({ isActive: true }).select('_id');
      for (const ws of workspaces) {
        const messages = await Message.countDocuments({ workspace: ws._id, direction: 'outgoing', timestamp: { $gte: start, $lte: end } });
        await Usage.findOneAndUpdate(
          { workspace: ws._id, period },
          { $inc: { messages } },
          { upsert: true }
        );
      }
      console.log(`[ReportJob] Usage aggregated for ${workspaces.length} workspaces`);
    } catch (err) {
      console.error('[ReportJob] Error:', err.message);
    }
  });

  console.log('[ReportJob] Scheduler started');
};

module.exports = { startReportJob };
