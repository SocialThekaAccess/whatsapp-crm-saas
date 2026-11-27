const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  description: { type: String, default: '' },
  badgeColor: { type: String, default: 'brand' }, // brand | green | yellow
  icon: { type: String, default: 'package' },
  price: { type: Number, required: true },
  yearlyPrice: { type: Number, default: 0 },
  billingCycle: { type: String, enum: ['monthly', 'yearly'], default: 'monthly' },
  limits: {
    users: { type: Number, default: 1 },        // 0 = unlimited
    messages: { type: Number, default: 1000 },  // 0 = unlimited
    contacts: { type: Number, default: 500 },   // 0 = unlimited
    campaigns: { type: Number, default: 5 },    // 0 = unlimited
    flows: { type: Number, default: 2 },        // 0 = unlimited
  },
  features: [{ type: String }],
  isActive: { type: Boolean, default: true },
  sortOrder: { type: Number, default: 0 },
  razorpayPlanId: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Plan', planSchema);
