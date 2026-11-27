const Workspace = require('../models/Workspace');
const Membership = require('../models/Membership');
const User = require('../models/User');
const { success, error } = require('../utils/responseHandler');

exports.getCurrent = async (req, res) => {
  try {
    const workspace = await Workspace.findById(req.workspaceId).populate('owner', 'name email');
    if (!workspace) return error(res, 'Workspace not found', 404);
    return success(res, { workspace });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.update = async (req, res) => {
  try {
    const { name, timezone } = req.body;
    const workspace = await Workspace.findByIdAndUpdate(req.workspaceId, { name, timezone }, { new: true });
    return success(res, { workspace });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateWhatsAppConfig = async (req, res) => {
  try {
    const { phoneNumberId, accessToken, webhookVerifyToken, businessAccountId } = req.body;
    const workspace = await Workspace.findByIdAndUpdate(
      req.workspaceId,
      { 'whatsapp.phoneNumberId': phoneNumberId, 'whatsapp.accessToken': accessToken, 'whatsapp.webhookVerifyToken': webhookVerifyToken, 'whatsapp.businessAccountId': businessAccountId },
      { new: true }
    );
    return success(res, { workspace });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getMembers = async (req, res) => {
  try {
    const members = await Membership.find({ workspace: req.workspaceId, status: 'active' }).populate('user', 'name email avatar');
    return success(res, { members });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.inviteMember = async (req, res) => {
  try {
    const { email, role } = req.body;
    const user = await User.findOne({ email });
    if (!user) return error(res, 'No user found with that email', 404);
    const existing = await Membership.findOne({ workspace: req.workspaceId, user: user._id });
    if (existing) return error(res, 'User is already a member', 400);
    const membership = await Membership.create({ workspace: req.workspaceId, user: user._id, role, invitedBy: req.user._id });
    return success(res, { membership }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.removeMember = async (req, res) => {
  try {
    await Membership.findOneAndDelete({ workspace: req.workspaceId, user: req.params.userId });
    return success(res, { message: 'Member removed.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
