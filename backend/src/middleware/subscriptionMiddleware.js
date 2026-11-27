const Subscription = require('../models/Subscription');

exports.checkSubscription = async (req, res, next) => {
  try {
    const sub = await Subscription.findOne({ workspace: req.workspaceId });

    if (!sub) {
      return res.status(402).json({ success: false, message: 'No active subscription. Please choose a plan.' });
    }

    const allowedStatuses = ['active', 'trial'];
    if (!allowedStatuses.includes(sub.status)) {
      return res.status(402).json({ success: false, message: `Subscription is ${sub.status}. Please renew your plan.` });
    }

    if (sub.status === 'trial' && sub.trialEndsAt && sub.trialEndsAt < new Date()) {
      sub.status = 'expired';
      await sub.save();
      return res.status(402).json({ success: false, message: 'Trial expired. Please choose a plan.' });
    }

    req.subscription = sub;
    next();
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
};
