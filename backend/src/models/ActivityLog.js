const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  action: { type: String, required: true },  // e.g. 'lead.created', 'campaign.launched'
  entity: { type: String },   // e.g. 'Lead', 'Campaign'
  entityId: { type: mongoose.Schema.Types.ObjectId },
  description: { type: String, default: '' },
  metadata: { type: Map, of: mongoose.Schema.Types.Mixed, default: {} },
  ip: { type: String, default: '' },
}, { timestamps: true });

activityLogSchema.index({ workspace: 1, createdAt: -1 });
activityLogSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
