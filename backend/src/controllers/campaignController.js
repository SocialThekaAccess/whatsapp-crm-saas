const Campaign = require('../models/Campaign');
const campaignService = require('../services/campaignService');
const { success, error } = require('../utils/responseHandler');

exports.getAll = async (req, res) => {
  try {
    const campaigns = await Campaign.find({ workspace: req.workspaceId }).sort({ createdAt: -1 });
    return success(res, { campaigns });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getById = async (req, res) => {
  try {
    const campaign = await Campaign.findOne({ _id: req.params.id, workspace: req.workspaceId });
    if (!campaign) return error(res, 'Campaign not found', 404);
    return success(res, { campaign });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.create = async (req, res) => {
  try {
    const campaign = await Campaign.create({ ...req.body, workspace: req.workspaceId, createdBy: req.user._id });
    return success(res, { campaign }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const campaign = await Campaign.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, req.body, { new: true });
    if (!campaign) return error(res, 'Campaign not found', 404);
    return success(res, { campaign });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.remove = async (req, res) => {
  try {
    await Campaign.findOneAndDelete({ _id: req.params.id, workspace: req.workspaceId });
    return success(res, { message: 'Campaign deleted.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.launch = async (req, res) => {
  try {
    const campaign = await Campaign.findOne({ _id: req.params.id, workspace: req.workspaceId });
    if (!campaign) return error(res, 'Campaign not found', 404);
    await campaignService.launch(campaign, req.workspaceId);
    return success(res, { message: 'Campaign launched.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.pause = async (req, res) => {
  try {
    const campaign = await Campaign.findOneAndUpdate({ _id: req.params.id, workspace: req.workspaceId }, { status: 'paused' }, { new: true });
    return success(res, { campaign });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
