const User = require('../models/User');
const Workspace = require('../models/Workspace');
const Membership = require('../models/Membership');
const Subscription = require('../models/Subscription');
const generateToken = require('../utils/generateToken');
const emailService = require('../utils/emailService');
const { success, error } = require('../utils/responseHandler');
const crypto = require('crypto');

exports.register = async (req, res) => {
  try {
    const { name, email, password, workspaceName } = req.body;
    if (await User.findOne({ email })) return error(res, 'Email already in use', 400);

    const user = await User.create({ name, email, password });
    const slug = workspaceName.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
    const workspace = await Workspace.create({ name: workspaceName, owner: user._id, slug });
    await Membership.create({ workspace: workspace._id, user: user._id, role: 'owner' });

    const token = generateToken({ userId: user._id, workspaceId: workspace._id, role: user.role });
    return success(res, { token, user, workspace }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) return error(res, 'Invalid credentials', 401);

    const membership = await Membership.findOne({ user: user._id, status: 'active' }).populate('workspace');
    const workspace = membership?.workspace || null;
    const token = generateToken({ userId: user._id, workspaceId: workspace?._id, role: user.role });

    return success(res, { token, user, workspace });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return success(res, { message: 'If that email exists, a reset link was sent.' });

    const token = crypto.randomBytes(32).toString('hex');
    user.passwordResetToken = crypto.createHash('sha256').update(token).digest('hex');
    user.passwordResetExpires = Date.now() + 60 * 60 * 1000; // 1 hour
    await user.save();

    await emailService.sendPasswordReset(user.email, token);
    return success(res, { message: 'Reset link sent.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } });
    if (!user) return error(res, 'Invalid or expired reset token', 400);

    user.password = password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();
    return success(res, { message: 'Password updated.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getProfile = async (req, res) => {
  try {
    return success(res, { user: req.user });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, { name, phone }, { new: true });
    return success(res, { user });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(currentPassword))) return error(res, 'Current password is incorrect', 400);
    user.password = newPassword;
    await user.save();
    return success(res, { message: 'Password changed.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
