import React from 'react';
import { Link } from 'react-router-dom';
import { Check, CircleDot, ArrowLeft } from 'lucide-react';

const plans = [
  {
    name: 'Starter', price: 999, users: '1 user', messages: '1,000 msgs/mo',
    features: ['Live chat', 'Basic automation', 'Email support', 'Contact management'],
  },
  {
    name: 'Growth', price: 2999, users: '5 users', messages: '10,000 msgs/mo',
    features: ['Everything in Starter', 'CRM & Pipeline', 'Flow builder', 'Campaigns', 'Priority support'],
    popular: true,
  },
  {
    name: 'Enterprise', price: 9999, users: 'Unlimited users', messages: 'Unlimited msgs',
    features: ['Everything in Growth', 'Custom integrations', 'Dedicated manager', 'Advanced analytics', 'SLA'],
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-yellow-100 px-4 sm:px-6 h-16 flex items-center justify-between max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-yellow-400 flex items-center justify-center">
            <CircleDot className="w-3.5 h-3.5 text-surface-900" />
          </div>
          <span className="font-bold text-surface-900">AutoCRM</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-surface-600 hover:text-yellow-700">Login</Link>
          <Link to="/register" className="bg-yellow-400 hover:bg-yellow-500 text-surface-900 font-semibold px-4 py-2 rounded-lg text-sm transition-colors">Get Started</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">Pricing</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-surface-900 mb-3">Simple, Transparent Pricing</h1>
          <p className="text-surface-500">Choose the plan that fits your business. All plans include 14-day free trial.</p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.name}
              className={`relative bg-white border rounded-2xl p-6 flex flex-col transition-shadow hover:shadow-lg ${
                plan.popular ? 'border-yellow-400 shadow-lg ring-2 ring-yellow-300' : 'border-surface-200'
              }`}>
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-yellow-400 text-surface-900 text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                  ⭐ Most Popular
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-bold text-surface-900">{plan.name}</h3>
                <p className="text-xs text-surface-400 mt-0.5">{plan.users}</p>
              </div>
              <div className="mb-1">
                <span className="text-4xl font-extrabold text-surface-900">₹{plan.price.toLocaleString()}</span>
                <span className="text-surface-400 text-sm">/mo</span>
              </div>
              <p className="text-xs text-surface-400 mb-5">{plan.messages}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-surface-600">
                    <Check className="w-4 h-4 text-yellow-600 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/register"
                className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  plan.popular
                    ? 'bg-yellow-400 hover:bg-yellow-500 text-surface-900'
                    : 'border border-yellow-400 text-yellow-700 hover:bg-yellow-50'
                }`}>
                Start Free Trial
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ bottom note */}
        <p className="text-center text-xs text-surface-400 mt-8">
          All prices are in INR. Cancel anytime. No hidden fees.
        </p>
      </div>
    </div>
  );
};

export default Pricing;
