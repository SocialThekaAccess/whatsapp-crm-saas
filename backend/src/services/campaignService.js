const Campaign = require('../models/Campaign');
const Contact = require('../models/Contact');
const whatsappService = require('./whatsappService');

const campaignService = {
  launch: async (campaign, workspaceId) => {
    // Gather recipients
    let contacts = [];
    if (campaign.audience === 'all') {
      contacts = await Contact.find({ workspace: workspaceId, isBlocked: false }).select('phone');
    } else if (campaign.audience === 'custom' && campaign.contactIds.length) {
      contacts = await Contact.find({ _id: { $in: campaign.contactIds } }).select('phone');
    } else {
      contacts = await Contact.find({ workspace: workspaceId, tags: campaign.audience, isBlocked: false }).select('phone');
    }

    await Campaign.findByIdAndUpdate(campaign._id, { status: 'running', startedAt: new Date(), 'stats.total': contacts.length });

    let sent = 0, failed = 0;
    for (const contact of contacts) {
      try {
        await whatsappService.sendMessage(workspaceId, contact.phone, campaign.message);
        sent++;
      } catch {
        failed++;
      }
      // Respect WhatsApp rate limits
      await new Promise((r) => setTimeout(r, 100));
    }

    await Campaign.findByIdAndUpdate(campaign._id, {
      status: 'completed',
      completedAt: new Date(),
      'stats.sent': sent,
      'stats.failed': failed,
    });
  },
};

module.exports = campaignService;
