const paymentService = require('../../services/paymentService');
const subscriptionService = require('../../services/subscriptionService');
const Payment = require('../../models/Payment');

exports.handleWebhook = async (req, res) => {
  const signature = req.headers['x-razorpay-signature'];
  const rawBody = req.body; // raw buffer via express.raw()

  if (!paymentService.verifyWebhookSignature(rawBody, signature)) {
    return res.status(400).json({ error: 'Invalid webhook signature' });
  }

  res.sendStatus(200); // acknowledge before processing

  try {
    const event = JSON.parse(rawBody.toString());
    const { event: eventName, payload } = event;

    if (eventName === 'payment.captured') {
      const payment = payload.payment?.entity;
      await Payment.findOneAndUpdate(
        { gatewayPaymentId: payment.id },
        { status: 'success', paidAt: new Date() }
      );
    }

    if (eventName === 'subscription.charged') {
      const sub = payload.subscription?.entity;
      const payment = payload.payment?.entity;
      if (sub?.notes?.workspaceId && sub?.notes?.planId) {
        await subscriptionService.activate(sub.notes.workspaceId, sub.notes.planId, payment.id, payment.order_id);
      }
    }

    if (eventName === 'subscription.cancelled') {
      const sub = payload.subscription?.entity;
      if (sub?.notes?.workspaceId) {
        const { Subscription } = require('../../models/Subscription');
        await Subscription.findOneAndUpdate(
          { razorpaySubscriptionId: sub.id },
          { status: 'cancelled', cancelledAt: new Date() }
        );
      }
    }
  } catch (err) {
    console.error('Razorpay webhook error:', err.message);
  }
};
