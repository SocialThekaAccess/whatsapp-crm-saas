const Flow = require('../models/Flow');
const { success, error } = require('../utils/responseHandler');

exports.getAll = async (req, res) => {
  try {
    const flows = await Flow.find({ workspace: req.workspaceId }).sort({ createdAt: -1 });
    return success(res, { flows });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getById = async (req, res) => {
  try {
    const flow = await Flow.findOne({ _id: req.params.id, workspace: req.workspaceId });
    if (!flow) return error(res, 'Flow not found', 404);
    return success(res, { flow });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const flow = await Flow.create({ ...req.body, workspace: req.workspaceId, createdBy: req.user._id });
    return success(res, { flow }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const flow = await Flow.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, req.body, { new: true });
    if (!flow) return error(res, 'Flow not found', 404);
    return success(res, { flow });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await Flow.findOneAndDelete({ _id: req.params.id, workspace: req.workspaceId });
    return success(res, { message: 'Flow deleted.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.toggle = async (req, res) => {
  try {
    const flow = await Flow.findOne({ _id: req.params.id, workspace: req.workspaceId });
    if (!flow) return error(res, 'Flow not found', 404);
    flow.status = flow.status === 'active' ? 'inactive' : 'active';
    await flow.save();
    return success(res, { flow });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
