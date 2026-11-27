const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true, unique: true },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
  status: { type: String, enum: ['trial', 'active', 'past_due', 'cancelled', 'expired'], default: 'trial' },
  trialEndsAt: { type: Date, default: null },
  currentPeriodStart: { type: Date, default: Date.now },
  currentPeriodEnd: { type: Date, default: null },
  cancelledAt: { type: Date, default: null },
  razorpaySubscriptionId: { type: String, default: '' },
  razorpayCustomerId: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);
