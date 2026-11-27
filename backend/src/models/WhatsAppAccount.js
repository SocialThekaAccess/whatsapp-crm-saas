const mongoose = require('mongoose');

const whatsAppAccountSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true, unique: true },
  phoneNumberId: { type: String, required: true },
  phoneNumber: { type: String, default: '' },
  businessAccountId: { type: String, default: '' },
  accessToken: { type: String, required: true },
  webhookVerifyToken: { type: String, default: '' },
  displayName: { type: String, default: '' },
  qualityRating: { type: String, enum: ['GREEN', 'YELLOW', 'RED', 'UNKNOWN'], default: 'UNKNOWN' },
  messagingLimit: { type: String, default: '1K' },
  isConnected: { type: Boolean, default: false },
  connectedAt: { type: Date, default: null },
  lastWebhookAt: { type: Date, default: null },
  dailyMessageCount: { type: Number, default: 0 },
  dailyCountResetAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('WhatsAppAccount', whatsAppAccountSchema);
