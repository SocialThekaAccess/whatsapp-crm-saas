const Message = require('../models/Message');
const Campaign = require('../models/Campaign');
const Lead = require('../models/Lead');
const Contact = require('../models/Contact');
const { success, error } = require('../utils/responseHandler');

exports.getSummary = async (req, res) => {
  try {
    const wId = req.workspaceId;
    const { from, to } = req.query;
    const dateFilter = {};
    if (from) dateFilter.$gte = new Date(from);
    if (to) dateFilter.$lte = new Date(to);
    const msgFilter = { workspace: wId, ...(Object.keys(dateFilter).length && { timestamp: dateFilter }) };

    const [messagesSent, messagesDelivered, campaigns, leadsWon, contacts] = await Promise.all([
      Message.countDocuments({ ...msgFilter, direction: 'outgoing' }),
      Message.countDocuments({ ...msgFilter, direction: 'outgoing', status: 'delivered' }),
      Campaign.countDocuments({ workspace: wId, status: 'completed' }),
      Lead.countDocuments({ workspace: wId, status: 'won' }),
      Contact.countDocuments({ workspace: wId }),
    ]);

    return success(res, { summary: { messagesSent, messagesDelivered, campaigns, leadsWon, contacts } });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getMessageChart = async (req, res) => {
  try {
    const days = parseInt(req.query.days, 10) || 7;
    const data = [];
    for (let i = days - 1; i >= 0; i--) {
      const start = new Date();
      start.setDate(start.getDate() - i);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      const count = await Message.countDocuments({ workspace: req.workspaceId, direction: 'outgoing', timestamp: { $gte: start, $lte: end } });
      data.push({ label: start.toLocaleDateString('en-US', { weekday: 'short' }), value: count });
    }
    return success(res, { chartData: data });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
