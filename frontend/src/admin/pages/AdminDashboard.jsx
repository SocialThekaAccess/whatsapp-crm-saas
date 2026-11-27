import React, { useEffect, useState } from 'react';
import StatCard from '../../components/dashboard/StatCard';
import ActivityChart from '../../components/dashboard/ActivityChart';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, revenue: 0, activeSubscriptions: 0, mrr: 0 });
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    // TODO: adminService.getDashboardStats()
    setStats({ users: 512, revenue: 1480000, activeSubscriptions: 348, mrr: 148000 });
    setChartData([
      { label: 'Jul', value: 55 }, { label: 'Aug', value: 65 },
      { label: 'Sep', value: 70 }, { label: 'Oct', value: 80 },
      { label: 'Nov', value: 90 }, { label: 'Dec', value: 100 },
    ]);
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Admin Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Users" value={stats.users.toLocaleString()} icon="👥" change="24 this week" changeType="up" />
        <StatCard title="Active Subscriptions" value={stats.activeSubscriptions.toLocaleString()} icon="💳" change="12 new" changeType="up" />
        <StatCard title="MRR" value={`₹${(stats.mrr / 1000).toFixed(0)}K`} icon="📈" change="8% growth" changeType="up" />
        <StatCard title="Total Revenue" value={`₹${(stats.revenue / 100000).toFixed(1)}L`} icon="💰" change="All time" changeType="neutral" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ActivityChart data={chartData} />
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Plan Distribution</h3>
          <ul className="space-y-3">
            {[{ name: 'Starter', count: 180, pct: 52 }, { name: 'Growth', count: 130, pct: 37 }, { name: 'Enterprise', count: 38, pct: 11 }].map((p) => (
              <li key={p.name}>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{p.name}</span><span>{p.count} workspaces ({p.pct}%)</span>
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

export default AdminDashboard;
