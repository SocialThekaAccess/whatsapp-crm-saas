import React, { useEffect, useState } from 'react';
import StatCard from '../../components/dashboard/StatCard';
import ActivityChart from '../../components/dashboard/ActivityChart';

const Revenue = () => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    setChartData([
      { label: 'Jun', value: 45 }, { label: 'Jul', value: 55 },
      { label: 'Aug', value: 65 }, { label: 'Sep', value: 72 },
      { label: 'Oct', value: 80 }, { label: 'Nov', value: 100 },
    ]);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Revenue</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="MRR" value="₹1,48,000" icon="📈" change="8% vs last month" changeType="up" />
        <StatCard title="ARR" value="₹17.7L" icon="💰" change="Projected" changeType="neutral" />
        <StatCard title="Total Collected" value="₹14.8L" icon="✅" change="All time" changeType="neutral" />
        <StatCard title="Churn Rate" value="2.3%" icon="📉" change="Down 0.5%" changeType="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ActivityChart data={chartData} />
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Revenue by Plan</h3>
          <ul className="space-y-3">
            {[
              { name: 'Starter', revenue: '₹1,79,820', pct: 12 },
              { name: 'Growth', revenue: '₹8,98,100', pct: 60 },
              { name: 'Enterprise', revenue: '₹4,07,957', pct: 28 },
            ].map((p) => (
              <li key={p.name}>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{p.name}</span><span>{p.revenue} ({p.pct}%)</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${p.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Revenue;
