import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Checkout = () => {
  const [searchParams] = useSearchParams();
  const planId = searchParams.get('plan');
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const planNames = { '1': 'Starter', '2': 'Growth', '3': 'Enterprise' };
  const planPrices = { '1': 999, '2': 2999, '3': 9999 };

  const handlePay = async () => {
    setLoading(true);
    // TODO: subscriptionService.createOrder(planId) → Razorpay checkout
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    navigate('/subscription/billing');
  };

  return (
    <div className="flex flex-col gap-6 max-w-md">
      <h2 className="text-xl font-bold text-gray-800">Checkout</h2>
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Plan</span>
          <span className="font-semibold text-gray-800">{planNames[planId] || 'Unknown'}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Amount</span>
          <span className="font-semibold text-gray-800">₹{planPrices[planId] || 0}/month</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Tax (18% GST)</span>
          <span className="text-gray-800">₹{Math.round((planPrices[planId] || 0) * 0.18)}</span>
        </div>
        <hr />
        <div className="flex justify-between font-semibold">
          <span className="text-gray-700">Total</span>
          <span className="text-gray-900">₹{Math.round((planPrices[planId] || 0) * 1.18)}</span>
        </div>
        <button onClick={handlePay} disabled={loading}
          className="bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 disabled:opacity-60 transition-colors mt-2">
          {loading ? 'Redirecting to payment...' : 'Pay Now'}
        </button>
        <button onClick={() => navigate('/subscription/plans')} className="text-sm text-center text-gray-400 hover:text-gray-600">
          ← Change plan
        </button>
      </div>
    </div>
  );
};

export default Checkout;
