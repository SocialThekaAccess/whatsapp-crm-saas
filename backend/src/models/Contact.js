const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, lowercase: true, trim: true, default: '' },
  avatar: { type: String, default: '' },
  tags: [{ type: String, trim: true }],
  customFields: { type: Map, of: String, default: {} },
  notes: { type: String, default: '' },
  isBlocked: { type: Boolean, default: false },
  source: { type: String, default: 'manual' },
}, { timestamps: true });

contactSchema.index({ workspace: 1, phone: 1 }, { unique: true });

module.exports = mongoose.model('Contact', contactSchema);
