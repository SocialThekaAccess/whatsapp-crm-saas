const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  contact: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', default: null },
  name: { type: String, required: true, trim: true },
  phone: { type: String, trim: true },
  email: { type: String, lowercase: true, trim: true },
  source: { type: String, default: 'manual' },
  status: { type: String, enum: ['new', 'contacted', 'qualified', 'won', 'lost'], default: 'new' },
  value: { type: Number, default: 0 },
  notes: { type: String, default: '' },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  pipeline: { type: String, default: 'default' },
  closedAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
