const mongoose = require('mongoose');

const flowExecutionSchema = new mongoose.Schema({
  workspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  flow: { type: mongoose.Schema.Types.ObjectId, ref: 'Flow', required: true },
  contact: { type: mongoose.Schema.Types.ObjectId, ref: 'Contact', required: true },
  conversation: { type: mongoose.Schema.Types.ObjectId, ref: 'Conversation' },
  status: { type: String, enum: ['running', 'completed', 'failed', 'paused'], default: 'running' },
  currentStepId: { type: Number, default: 0 },
  context: { type: Map, of: mongoose.Schema.Types.Mixed, default: {} },  // stores collected data
  stepHistory: [{
    stepId: Number,
    stepType: String,
    executedAt: Date,
    result: String,
  }],
  startedAt: { type: Date, default: Date.now },
  completedAt: Date,
  errorMessage: { type: String, default: '' },
}, { timestamps: true });

flowExecutionSchema.index({ flow: 1, contact: 1, status: 1 });

module.exports = mongoose.model('FlowExecution', flowExecutionSchema);
