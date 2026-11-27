import React from 'react';
import { Link } from 'react-router-dom';

const plans = [
  { name: 'Starter', price: 999, users: '1 user', messages: '1,000 msgs/mo', features: ['Live chat', 'Basic automation', 'Email support'] },
  { name: 'Growth', price: 2999, users: '5 users', messages: '10,000 msgs/mo', features: ['Everything in Starter', 'CRM & Pipeline', 'Flow builder', 'Priority support'], popular: true },
  { name: 'Enterprise', price: 9999, users: 'Unlimited users', messages: 'Unlimited msgs', features: ['Everything in Growth', 'Custom integrations', 'Dedicated manager', 'SLA'] },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-4">Simple, Transparent Pricing</h1>
        <p className="text-center text-gray-500 mb-12">Choose the plan that fits your business. All plans include 14-day free trial.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative border ${plan.popular ? 'border-green-600 shadow-lg scale-105' : 'border-gray-200'} rounded-2xl p-6 flex flex-col`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs px-3 py-1 rounded-full font-medium">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-semibold text-gray-800 mb-1">{plan.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{plan.users}</p>
              <p className="text-4xl font-extrabold text-gray-900 mb-1">₹{plan.price}<span className="text-base text-gray-400 font-normal">/mo</span></p>
              <p className="text-xs text-gray-400 mb-6">{plan.messages}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="text-sm text-gray-600 flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className={`block text-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  plan.popular ? 'bg-green-600 text-white hover:bg-green-700' : 'border border-green-600 text-green-600 hover:bg-green-50'
                }`}
              >
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
