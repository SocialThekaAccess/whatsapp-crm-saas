const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const Workspace = require('../models/Workspace');
const Plan = require('../models/Plan');

const subscriptionService = {
  activate: async (workspaceId, planId, paymentId, orderId) => {
    const plan = await Plan.findById(planId);
    if (!plan) throw new Error('Plan not found');

    const periodEnd = new Date();
    periodEnd.setMonth(periodEnd.getMonth() + 1);

    const subscription = await Subscription.findOneAndUpdate(
      { workspace: workspaceId },
      {
        plan: planId,
        status: 'active',
        currentPeriodStart: new Date(),
        currentPeriodEnd: periodEnd,
        cancelledAt: null,
      },
      { upsert: true, new: true }
    );

    await Payment.create({
      workspace: workspaceId,
      subscription: subscription._id,
      plan: planId,
      amount: plan.price * 100,
      status: 'success',
      gatewayPaymentId: paymentId,
      gatewayOrderId: orderId,
      paidAt: new Date(),
    });

    await Workspace.findByIdAndUpdate(workspaceId, { plan: planId });
    return subscription;
  },

  checkExpiry: async () => {
    const expired = await Subscription.find({ status: 'active', currentPeriodEnd: { $lt: new Date() } });
    for (const sub of expired) {
      sub.status = 'expired';
      await sub.save();
    }
    return expired.length;
  },

  startTrial: async (workspaceId, planId) => {
    const trialEnd = new Date();
    trialEnd.setDate(trialEnd.getDate() + 14);

    return Subscription.findOneAndUpdate(
      { workspace: workspaceId },
      { plan: planId, status: 'trial', trialEndsAt: trialEnd, currentPeriodEnd: trialEnd },
      { upsert: true, new: true }
    );
  },
};

module.exports = subscriptionService;
