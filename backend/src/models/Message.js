const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation', required: true },
  contact: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact' },
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  direction: { type: String, enum: ['incoming', 'outgoing'], required: true },
  type: { type: String, enum: ['text', 'image', 'video', 'audio', 'document', 'template', 'interactive'], default: 'text' },
  body: { type: String, default: '' },
  mediaUrl: { type: String, default: '' },
  status: { type: String, enum: ['sent', 'delivered', 'read', 'failed'], default: 'sent' },
  waMessageId: { type: String, default: '' },
  timestamp: { type: Date, default: Date.now },
}, { timestamps: true });

messageSchema.index({ conversation: 1, timestamp: -1 });

module.exports = mongoose.model('Message', messageSchema);
