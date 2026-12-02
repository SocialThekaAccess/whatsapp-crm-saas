import React, { useEffect, useState } from 'react';
import { Users, CreditCard, TrendingUp, DollarSign } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import adminService from '../../services/adminService';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminService.getDashboard(), adminService.getRevenue()])
      .then(([d, r]) => { setStats(d.stats); setRevenue(r.revenue || []); })
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Users', value: stats?.users ?? 0, icon: Users, color: 'bg-blue-500' },
    { label: 'Active Subscriptions', value: stats?.activeSubscriptions ?? 0, icon: CreditCard, color: 'bg-brand-500' },
    { label: 'Total Revenue', value: stats?.totalRevenue ? `₹${((stats.totalRevenue) / 100).toLocaleString()}` : '₹0', icon: DollarSign, color: 'bg-emerald-500' },
    { label: 'Workspaces', value: stats?.workspaces ?? 0, icon: TrendingUp, color: 'bg-amber-500' },
  ];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-surface-900">Admin Dashboard</h1>
        <p className="text-xs md:text-sm text-surface-500">Platform overview</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {statCards.map(s => (
          <div key={s.label} className="card card-padding flex flex-col gap-2">
            {loading ? <div className="skeleton h-16 rounded" /> : (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-surface-500 truncate">{s.label}</span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${s.color}`}>
                    <s.icon className="w-4 h-4 text-white" />
                  </div>
                </div>
                <p className="text-xl md:text-2xl font-bold text-surface-900">{s.value}</p>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="card card-padding">
        <h3 className="font-semibold text-surface-800 text-sm md:text-base mb-4">Monthly Revenue</h3>
        {loading ? <div className="skeleton h-40 rounded-lg" /> : revenue.length === 0 ? (
          <p className="text-center text-surface-400 text-sm py-10">No revenue data yet</p>
        ) : (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={revenue} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="_id" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={v => [`₹${(v/100).toLocaleString()}`, 'Revenue']} contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="total" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
