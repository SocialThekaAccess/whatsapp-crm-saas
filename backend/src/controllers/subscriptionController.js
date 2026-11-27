const Plan = require('../models/Plan');
const Subscription = require('../models/Subscription');
const Payment = require('../models/Payment');
const paymentService = require('../services/paymentService');
const subscriptionService = require('../services/subscriptionService');
const { success, error } = require('../utils/responseHandler');

exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find({ isActive: true }).sort({ sortOrder: 1 });
    return success(res, { plans });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getCurrent = async (req, res) => {
  try {
    const sub = await Subscription.findOne({ workspace: req.workspaceId }).populate('plan');
    return success(res, { subscription: sub });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.createOrder = async (req, res) => {
  try {
    const { planId } = req.body;
    const plan = await Plan.findById(planId);
    if (!plan) return error(res, 'Plan not found', 404);
    const order = await paymentService.createOrder(plan.price * 100, { workspaceId: req.workspaceId.toString(), planId });
    return success(res, { order, key: process.env.RAZORPAY_KEY_ID });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId } = req.body;
    const isValid = paymentService.verifySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature);
    if (!isValid) return error(res, 'Payment verification failed', 400);
    const subscription = await subscriptionService.activate(req.workspaceId, planId, razorpay_payment_id, razorpay_order_id);
    return success(res, { subscription });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.cancel = async (req, res) => {
  try {
    await Subscription.findOneAndUpdate({ workspace: req.workspaceId }, { status: 'cancelled', cancelledAt: new Date() });
    return success(res, { message: 'Subscription cancelled.' });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getInvoices = async (req, res) => {
  try {
    const payments = await Payment.find({ workspace: req.workspaceId, status: 'success' }).sort({ createdAt: -1 }).populate('plan', 'name');
    return success(res, { payments });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
