import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import PublicNavbar from '../../components/common/PublicNavbar';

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
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />

      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-brand-100 text-brand-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">Pricing</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-3">Simple, Transparent Pricing</h1>
          <p className="text-stone-500">All plans include 14-day free trial. No credit card required.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const isSelected = selected === plan.name;
            return (
              <div key={plan.name}
                onClick={() => setSelected(plan.name)}
                className={`relative bg-white border rounded-2xl p-6 flex flex-col transition-all cursor-pointer hover:shadow-lg ${
                  isSelected
                    ? 'border-brand-600 shadow-lg ring-2 ring-brand-200'
                    : 'border-stone-200'
                }`}>

                {/* Most Popular badge — only on Growth but no border by default */}
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-stone-700 text-white text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                    ⭐ Most Popular
                  </div>
                )}

                <div className="mb-4">
                  <h3 className="text-lg font-bold text-stone-900">{plan.name}</h3>
                  <p className="text-xs text-stone-400 mt-0.5">{plan.users}</p>
                </div>
                <div className="mb-1">
                  <span className="text-4xl font-extrabold text-stone-900">₹{plan.price.toLocaleString()}</span>
                  <span className="text-stone-400 text-sm">/mo</span>
                </div>
                <p className="text-xs text-stone-400 mb-5">{plan.messages}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-stone-600">
                      <Check className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/register"
                  onClick={e => e.stopPropagation()}
                  className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    isSelected
                      ? 'bg-brand-700 hover:bg-brand-800 text-white'
                      : 'border border-stone-300 text-stone-700 hover:border-brand-700 hover:text-brand-700 hover:bg-brand-50'
                  }`}>
                  Start Free Trial
                </Link>
              </div>
            );
          })}
        </div>
        <p className="text-center text-xs text-stone-400 mt-8">All prices in INR. Cancel anytime. No hidden fees.</p>
      </div>
    </div>
  );
};

export default Pricing;
