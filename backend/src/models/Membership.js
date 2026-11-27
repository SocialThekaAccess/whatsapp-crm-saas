const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  role: { type: String, enum: ['owner', 'manager', 'agent'], default: 'agent' },
  invitedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['active', 'invited', 'suspended'], default: 'active' },
}, { timestamps: true });

membershipSchema.index({ workspace: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('Membership', membershipSchema);
