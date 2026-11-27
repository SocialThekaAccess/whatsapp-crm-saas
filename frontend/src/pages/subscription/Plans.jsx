import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Plans = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    // TODO: subscriptionService.getPlans()
    setPlans([
      { _id: '1', name: 'Starter', price: 999, users: 1, messages: 1000, features: ['Live chat', 'Basic automation', 'Email support'] },
      { _id: '2', name: 'Growth', price: 2999, users: 5, messages: 10000, features: ['Everything in Starter', 'CRM & Pipeline', 'Flow builder'], popular: true },
      { _id: '3', name: 'Enterprise', price: 9999, users: null, messages: null, features: ['Everything in Growth', 'Custom integrations', 'Dedicated manager'] },
    ]);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Choose a Plan</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan._id} className={`relative bg-white border ${plan.popular ? 'border-green-500 shadow-lg' : 'border-gray-200'} rounded-2xl p-6 flex flex-col`}>
            {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-3 py-1 rounded-full">Most Popular</span>}
            <h3 className="text-lg font-semibold text-gray-800">{plan.name}</h3>
            <p className="text-3xl font-extrabold text-gray-900 my-3">₹{plan.price}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
            <ul className="space-y-2 mb-6 flex-1">
              {plan.features.map((f) => <li key={f} className="text-sm text-gray-600 flex gap-2"><span className="text-green-600">✓</span>{f}</li>)}
            </ul>
            <button onClick={() => navigate(`/subscription/checkout?plan=${plan._id}`)}
              className={`py-2 rounded-lg text-sm font-medium transition-colors ${plan.popular ? 'bg-green-600 text-white hover:bg-green-700' : 'border border-green-600 text-green-600 hover:bg-green-50'}`}>
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
