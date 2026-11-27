const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  subscription: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
  amount: { type: Number, required: true },       // in paise
  currency: { type: String, default: 'INR' },
  status: { type: String, enum: ['created', 'success', 'failed', 'refunded'], default: 'created' },
  gateway: { type: String, default: 'razorpay' },
  gatewayOrderId: { type: String, default: '' },
  gatewayPaymentId: { type: String, default: '' },
  gatewaySignature: { type: String, default: '' },
  invoiceUrl: { type: String, default: '' },
  paidAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
