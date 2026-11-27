const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  id: { type: Number, required: true },
  type: { type: String, enum: ['Send Message', 'Ask Question', 'Set Tag', 'Assign Agent', 'Condition', 'End'], required: true },
  content: { type: String, default: '' },
  options: { type: Map, of: String, default: {} },
}, { _id: false });

const flowSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  name: { type: String, required: true, trim: true },
  trigger: { type: String, required: true },
  steps: [stepSchema],
  status: { type: String, enum: ['active', 'inactive'], default: 'inactive' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Flow', flowSchema);
