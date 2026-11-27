const Contact = require('../models/Contact');
const Message = require('../models/Message');
const Lead = require('../models/Lead');
const Campaign = require('../models/Campaign');
const Conversation = require('../models/Conversation');
const { success, error } = require('../utils/responseHandler');
const dayjs = require('dayjs');

exports.getStats = async (req, res) => {
  try {
    const wId = req.workspaceId;
    const { range = '30d' } = req.query;

    const daysMap = { '7d': 7, '30d': 30, '90d': 90 };
    const days = daysMap[range] || 30;
    const from = dayjs().subtract(days, 'day').toDate();

    const [
      totalContacts, newContacts,
      totalMessages, sentMessages, deliveredMessages, readMessages, failedMessages,
      totalLeads, openConversations, activeCampaigns,
    ] = await Promise.all([
      Contact.countDocuments({ workspace: wId }),
      Contact.countDocuments({ workspace: wId, createdAt: { $gte: from } }),
      Message.countDocuments({ workspace: wId }),
      Message.countDocuments({ workspace: wId, direction: 'outgoing', createdAt: { $gte: from } }),
      Message.countDocuments({ workspace: wId, direction: 'outgoing', status: 'delivered', createdAt: { $gte: from } }),
      Message.countDocuments({ workspace: wId, direction: 'outgoing', status: 'read', createdAt: { $gte: from } }),
      Message.countDocuments({ workspace: wId, direction: 'outgoing', status: 'failed', createdAt: { $gte: from } }),
      Lead.countDocuments({ workspace: wId }),
      Conversation.countDocuments({ workspace: wId, status: 'open' }),
      Campaign.countDocuments({ workspace: wId, status: { $in: ['running', 'scheduled'] } }),
    ]);

    const deliveryRate = sentMessages > 0 ? Math.round((deliveredMessages / sentMessages) * 100) : 0;
    const readRate = deliveredMessages > 0 ? Math.round((readMessages / deliveredMessages) * 100) : 0;

    return success(res, {
      stats: {
        totalContacts, newContacts,
        totalMessages, sentMessages, deliveredMessages, readMessages, failedMessages,
        totalLeads, openConversations, activeCampaigns,
        deliveryRate, readRate,
      },
    });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getChartData = async (req, res) => {
  try {
    const wId = req.workspaceId;
    const { range = '7d' } = req.query;
    const days = range === '30d' ? 30 : range === '90d' ? 90 : 7;
    const data = [];

    for (let i = days - 1; i >= 0; i--) {
      const start = dayjs().subtract(i, 'day').startOf('day').toDate();
      const end = dayjs().subtract(i, 'day').endOf('day').toDate();
      const [sent, received] = await Promise.all([
        Message.countDocuments({ workspace: wId, direction: 'outgoing', createdAt: { $gte: start, $lte: end } }),
        Message.countDocuments({ workspace: wId, direction: 'incoming', createdAt: { $gte: start, $lte: end } }),
      ]);
      data.push({
        label: days <= 7
          ? dayjs(start).format('ddd')
          : dayjs(start).format('DD MMM'),
        sent, received,
      });
    }
    return success(res, { chartData: data });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getRecentActivity = async (req, res) => {
  try {
    const conversations = await Conversation.find({ workspace: req.workspaceId })
      .sort({ lastMessageAt: -1 }).limit(8)
      .populate('contact', 'name phone avatar');
    return success(res, { conversations });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getCampaignPerformance = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ workspace: req.workspaceId, status: 'completed' })
      .sort({ completedAt: -1 }).limit(5)
      .select('name stats completedAt');
    return success(res, { campaigns });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
