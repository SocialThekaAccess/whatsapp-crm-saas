const Lead = require('../models/Lead');
const Task = require('../models/Task');
const { success, error } = require('../utils/responseHandler');

// --- Leads ---
exports.getLeads = async (req, res) => {
  try {
    const { status, assignedTo, page = 1, limit = 20 } = req.query;
    const filter = { workspace: req.workspaceId };
    if (status) filter.status = status;
    if (assignedTo) filter.assignedTo = assignedTo;
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit)).populate('assignedTo', 'name');
    const total = await Lead.countDocuments(filter);
    return success(res, { leads, total });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findOne({ _id: req.params.id, workspace: req.workspaceId }).populate('assignedTo', 'name');
    if (!lead) return error(res, 'Lead not found', 404);
    return success(res, { lead });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, workspace: req.workspaceId });
    return success(res, { lead }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, req.body, { new: true });
    if (!lead) return error(res, 'Lead not found', 404);
    return success(res, { lead });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.deleteLead = async (req, res) => {
  try {
    await Lead.findOneAndDelete({ _id: req.params.id, workspace: req.workspaceId });
    return success(res, { message: 'Lead deleted.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

// --- Tasks ---
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ workspace: req.workspaceId }).sort({ dueDate: 1 }).populate('assignedTo', 'name');
    return success(res, { tasks });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, workspace: req.workspaceId, createdBy: req.user._id });
    return success(res, { task }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, req.body, { new: true });
    if (!task) return error(res, 'Task not found', 404);
    return success(res, { task });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
