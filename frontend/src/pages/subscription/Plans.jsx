import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Zap } from 'lucide-react';
import subscriptionService from '../../services/subscriptionService';

const FALLBACK = [
  { _id: 'basic', name: 'Basic', price: 999, features: ['1 WhatsApp Account', '500 Contacts', '1,000 Messages/mo', 'Basic Chatbot', 'Email Support'] },
  { _id: 'pro', name: 'Pro', price: 2999, popular: true, features: ['1 WhatsApp Account', '5,000 Contacts', '10,000 Messages/mo', 'Advanced Automation', 'Campaigns', 'CRM & Pipeline', 'Priority Support'] },
  { _id: 'enterprise', name: 'Enterprise', price: 9999, features: ['Multiple Accounts', 'Unlimited Contacts', 'Unlimited Messages', 'Advanced Analytics', 'Team Management', 'Dedicated Manager', 'Custom Integration'] },
];

const Plans = () => {
  const navigate = useNavigate();
  const [plans, setPlans] = useState(FALLBACK);
  const [billing, setBilling] = useState('monthly');

  useEffect(() => {
    subscriptionService.getPlans().then(d => { if (d.plans?.length) setPlans(d.plans); }).catch(() => {});
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-xl md:text-2xl font-bold text-surface-900">Choose Your Plan</h1>
        <p className="text-surface-500 text-sm mt-1">Start free, upgrade when ready</p>
      </div>

      {/* Billing toggle */}
      <div className="flex justify-center">
        <div className="flex gap-1 bg-surface-200 rounded-lg p-1">
          {['monthly', 'yearly'].map(b => (
            <button key={b} onClick={() => setBilling(b)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md capitalize transition-all ${billing === b ? 'bg-white text-surface-900 shadow-sm' : 'text-surface-500'}`}>
              {b} {b === 'yearly' && <span className="text-emerald-600 text-xs font-semibold">-20%</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {plans.map(plan => (
          <div key={plan._id} className={`relative card card-padding flex flex-col ${plan.popular ? 'border-brand-400 shadow-card-hover ring-2 ring-brand-200' : ''}`}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-brand text-white text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
                <Zap className="w-3 h-3" /> Most Popular
              </div>
            )}
            <h3 className="text-lg font-bold text-surface-900 mb-1">{plan.name}</h3>
            <div className="mb-4">
              <span className="text-3xl font-extrabold text-surface-900">
                ₹{billing === 'yearly' ? Math.round((plan.yearlyPrice || plan.price * 10) / 12) : plan.price}
              </span>
              <span className="text-surface-400 text-sm">/mo</span>
              {billing === 'yearly' && <p className="text-xs text-emerald-600 mt-0.5">Billed yearly</p>}
            </div>
            <ul className="space-y-2 mb-6 flex-1">
              {plan.features?.map(f => (
                <li key={f} className="flex items-start gap-2 text-sm text-surface-600">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />{f}
                </li>
              ))}
            </ul>
            <button onClick={() => navigate(`/subscription/checkout?plan=${plan._id}`)}
              className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-colors ${plan.popular ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-brand-600 text-brand-600 hover:bg-brand-50'}`}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
