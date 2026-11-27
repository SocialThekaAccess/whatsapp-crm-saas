import React, { useState } from 'react';
import StatCard from '../../components/dashboard/StatCard';
import ActivityChart from '../../components/dashboard/ActivityChart';

const RANGES = ['Last 7 days', 'Last 30 days', 'Last 90 days'];

const Reports = () => {
  const [range, setRange] = useState('Last 7 days');

  const chartData = [
    { label: 'Mon', value: 60 }, { label: 'Tue', value: 80 },
    { label: 'Wed', value: 55 }, { label: 'Thu', value: 90 },
    { label: 'Fri', value: 70 }, { label: 'Sat', value: 40 },
    { label: 'Sun', value: 30 },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Reports</h2>
        <div className="flex gap-2">
          {RANGES.map((r) => (
            <button key={r} onClick={() => setRange(r)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${range === r ? 'bg-green-600 text-white border-green-600' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Messages Sent" value="8,530" icon="📨" change="12% vs prev" changeType="up" />
        <StatCard title="Delivered" value="8,100" icon="✅" change="95% delivery rate" changeType="neutral" />
        <StatCard title="Campaigns Run" value="18" icon="📢" change="3 this week" changeType="up" />
        <StatCard title="Leads Converted" value="42" icon="🎯" change="8% conversion" changeType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ActivityChart data={chartData} />
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Top Performing Campaigns</h3>
          <ul className="divide-y divide-gray-100">
            {['Diwali Offer', 'New Year Promo', 'Product Launch'].map((name, i) => (
              <li key={name} className="py-2 flex justify-between text-sm">
                <span className="text-gray-700">{name}</span>
                <span className="text-gray-400">{[1200, 850, 630][i]} sent</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Reports;
