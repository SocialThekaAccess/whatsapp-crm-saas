import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MessageSquare, CheckCircle, Megaphone, Target } from 'lucide-react';
import reportService from '../../services/reportService';
import { cn } from '../../utils/cn';

const RANGES = [{ label: '7D', days: 7 }, { label: '30D', days: 30 }, { label: '90D', days: 90 }];

const Reports = () => {
  const [days, setDays] = useState(7);
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      reportService.getSummary(),
      reportService.getMessageChart(days),
    ]).then(([s, c]) => { setSummary(s.summary); setChartData(c.chartData || []); })
      .catch(() => {}).finally(() => setLoading(false));
  }, [days]);

  const stats = [
    { label: 'Messages Sent', value: summary?.messagesSent ?? 0, icon: MessageSquare, color: 'text-brand-600 bg-brand-50' },
    { label: 'Delivered', value: summary?.messagesDelivered ?? 0, icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Campaigns', value: summary?.campaigns ?? 0, icon: Megaphone, color: 'text-amber-600 bg-amber-50' },
    { label: 'Leads Won', value: summary?.leadsWon ?? 0, icon: Target, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-surface-900">Reports</h1>
          <p className="text-xs md:text-sm text-surface-500">Platform analytics overview</p>
        </div>
        <div className="flex gap-1 bg-surface-200 rounded-lg p-1">
          {RANGES.map(r => (
            <button key={r.days} onClick={() => setDays(r.days)}
              className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all', days === r.days ? 'bg-white text-surface-900 shadow-sm' : 'text-surface-500')}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {stats.map(s => (
          <div key={s.label} className="card card-padding flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${s.color}`}>
              <s.icon className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-surface-400 truncate">{s.label}</p>
              <p className="text-lg md:text-xl font-bold text-surface-900">{loading ? '…' : s.value.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="card card-padding">
        <h3 className="font-semibold text-surface-800 text-sm md:text-base mb-4">Messages Per Day</h3>
        {loading ? <div className="skeleton h-40 md:h-56 rounded-lg" /> : (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }} />
              <Bar dataKey="value" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default Reports;
