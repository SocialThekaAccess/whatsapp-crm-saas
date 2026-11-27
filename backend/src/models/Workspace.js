const mongoose = require('mongoose');

const workspaceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slug: { type: String, unique: true, lowercase: true, trim: true },
  timezone: { type: String, default: 'Asia/Kolkata' },
  whatsapp: {
    phoneNumberId: { type: String, default: '' },
    accessToken: { type: String, default: '' },
    webhookVerifyToken: { type: String, default: '' },
    businessAccountId: { type: String, default: '' },
    isConnected: { type: Boolean, default: false },
  },
  plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', default: null },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Workspace', workspaceSchema);
