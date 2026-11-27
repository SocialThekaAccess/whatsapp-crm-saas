import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const MySubscription = () => {
  const [sub, setSub] = useState(null);

  useEffect(() => {
    // TODO: subscriptionService.getCurrent()
    setSub({ plan: 'Growth', status: 'active', renewsOn: '2024-12-01', messagesUsed: 4200, messagesLimit: 10000, usersUsed: 3, usersLimit: 5 });
  }, []);

  if (!sub) return <div className="text-gray-400 py-8">Loading...</div>;

  const msgPct = Math.round((sub.messagesUsed / sub.messagesLimit) * 100);
  const userPct = Math.round((sub.usersUsed / sub.usersLimit) * 100);

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <h2 className="text-xl font-bold text-gray-800">My Subscription</h2>
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-lg font-bold text-gray-800">{sub.plan} Plan</p>
            <p className="text-sm text-gray-500">Renews on {sub.renewsOn}</p>
          </div>
          <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full capitalize">{sub.status}</span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Messages</span><span>{sub.messagesUsed.toLocaleString()} / {sub.messagesLimit.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-green-500 h-2 rounded-full" style={{ width: `${msgPct}%` }} /></div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Team Members</span><span>{sub.usersUsed} / {sub.usersLimit}</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-2"><div className="bg-blue-500 h-2 rounded-full" style={{ width: `${userPct}%` }} /></div>
        </div>

        <div className="flex gap-3">
          <Link to="/subscription/plans" className="border border-green-600 text-green-600 px-4 py-2 rounded text-sm hover:bg-green-50 transition-colors">Upgrade Plan</Link>
          <Link to="/subscription/billing" className="border border-gray-300 text-gray-600 px-4 py-2 rounded text-sm hover:bg-gray-50 transition-colors">Billing History</Link>
        </div>
      </div>
    </div>
  );
};

export default MySubscription;
