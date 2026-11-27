const mongoose = require('mongoose');

const messageTemplateSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ['MARKETING', 'UTILITY', 'AUTHENTICATION'], required: true },
  language: { type: String, default: 'en' },
  status: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED', 'PAUSED'], default: 'PENDING' },
  headerType: { type: String, enum: ['TEXT', 'IMAGE', 'VIDEO', 'DOCUMENT', 'NONE'], default: 'NONE' },
  headerContent: { type: String, default: '' },
  body: { type: String, required: true },
  footer: { type: String, default: '' },
  buttons: [{
    type: { type: String, enum: ['QUICK_REPLY', 'URL', 'PHONE_NUMBER'] },
    text: String,
    url: String,
    phoneNumber: String,
  }],
  variables: [{ type: String }],  // e.g. ['{{1}}', '{{2}}']
  waTemplateId: { type: String, default: '' },
  rejectionReason: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('MessageTemplate', messageTemplateSchema);
