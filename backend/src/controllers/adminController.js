const User = require('../models/User');
const Workspace = require('../models/Workspace');
const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const Plan = require('../models/Plan');
const { success, error } = require('../utils/responseHandler');

exports.getDashboardStats = async (req, res) => {
  try {
    const [users, workspaces, activeSubscriptions, payments] = await Promise.all([
      User.countDocuments(),
      Workspace.countDocuments(),
      Subscription.countDocuments({ status: 'active' }),
      Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    ]);
    const totalRevenue = payments[0]?.total || 0;
    return success(res, { stats: { users, workspaces, activeSubscriptions, totalRevenue } });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (search) filter.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    const users = await User.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await User.countDocuments(filter);
    return success(res, { users, total });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return error(res, 'User not found', 404);
    // Using isActive field — add to schema if needed
    user.isActive = !user.isActive;
    await user.save();
    return success(res, { user });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find().sort({ sortOrder: 1 });
    return success(res, { plans });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.createPlan = async (req, res) => {
  try {
    const plan = await Plan.create(req.body);
    return success(res, { plan }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return success(res, { plan });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getSubscriptions = async (req, res) => {
  try {
    const subs = await Subscription.find().populate('workspace', 'name').populate('plan', 'name price').sort({ createdAt: -1 });
    return success(res, { subscriptions: subs });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('workspace', 'name').populate('plan', 'name').sort({ createdAt: -1 });
    return success(res, { payments });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getRevenue = async (req, res) => {
  try {
    const result = await Payment.aggregate([
      { $match: { status: 'success' } },
      { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } }, total: { $sum: '$amount' }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    return success(res, { revenue: result });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
