const mongoose = require('mongoose');

const conversationSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  contact: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  status: { type: String, enum: ['open', 'resolved', 'pending'], default: 'open' },
  lastMessage: { type: String, default: '' },
  lastMessageAt: { type: Date, default: Date.now },
  unreadCount: { type: Number, default: 0 },
  tags: [{ type: String }],
  isGroup: { type: Boolean, default: false },
  groupId: { type: String, default: '' },
}, { timestamps: true });

conversationSchema.index({ workspace: 1, lastMessageAt: -1 });

module.exports = mongoose.model('Conversation', conversationSchema);
