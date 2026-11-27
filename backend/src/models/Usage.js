const mongoose = require('mongoose');

const usageSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  period: { type: String, required: true },   // e.g. "2024-11"
  messages: { type: Number, default: 0 },
  campaigns: { type: Number, default: 0 },
  contacts: { type: Number, default: 0 },
  flows: { type: Number, default: 0 },
}, { timestamps: true });

usageSchema.index({ workspace: 1, period: 1 }, { unique: true });

module.exports = mongoose.model('Usage', usageSchema);
