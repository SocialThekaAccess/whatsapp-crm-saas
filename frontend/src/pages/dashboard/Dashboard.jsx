import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Users, MessageSquare, Target, Megaphone, CheckCircle, Eye, AlertCircle, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import dashboardService from '../../services/dashboardService';
import Loader from '../../components/common/Loader';
import { cn } from '../../utils/cn';

const timeAgo = (date) => {
  if (!date) return '';
  const diff = Math.floor((Date.now() - new Date(date)) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};

const ranges = [
  { label: '7 Days', value: '7d' },
  { label: '30 Days', value: '30d' },
  { label: '90 Days', value: '90d' },
];

const StatCard = ({ title, value, icon: Icon, iconBg, change, changeType, loading }) => (
  <div className="card card-padding flex flex-col gap-3">
    {loading ? (
      <div className="space-y-3">
        <div className="skeleton h-4 w-24 rounded" />
        <div className="skeleton h-8 w-16 rounded" />
      </div>
    ) : (
      <>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-surface-500">{title}</span>
          <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center', iconBg)}>
            <Icon className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="text-2xl font-bold text-surface-900">{value?.toLocaleString() ?? 0}</div>
        {change !== undefined && (
          <div className={cn('flex items-center gap-1 text-xs font-medium', changeType === 'up' ? 'text-emerald-600' : changeType === 'down' ? 'text-red-500' : 'text-surface-400')}>
            {changeType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : changeType === 'down' ? <ArrowDownRight className="w-3 h-3" /> : null}
            {change}
          </div>
        )}
      </>
    )}
  </div>
);

const Dashboard = () => {
  const [range, setRange] = useState('7d');
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [activity, setActivity] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    dashboardService.getStats(range)
      .then(d => setStats(d.stats))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));

    setChartLoading(true);
    dashboardService.getChartData(range)
      .then(d => setChartData(d.chartData || []))
      .catch(() => setChartData([]))
      .finally(() => setChartLoading(false));
  }, [range]);

  useEffect(() => {
    dashboardService.getRecentActivity().then(d => setActivity(d.conversations || [])).catch(() => {});
    dashboardService.getCampaignPerformance().then(d => setCampaigns(d.campaigns || [])).catch(() => {});
  }, []);

  const statCards = [
    { title: 'Total Contacts', value: stats?.totalContacts, icon: Users, iconBg: 'bg-blue-500', change: `${stats?.newContacts ?? 0} new this period`, changeType: 'up' },
    { title: 'Messages Sent', value: stats?.sentMessages, icon: MessageSquare, iconBg: 'bg-brand-500', change: `${stats?.deliveryRate ?? 0}% delivery rate`, changeType: 'up' },
    { title: 'Active Leads', value: stats?.totalLeads, icon: Target, iconBg: 'bg-amber-500', change: `${stats?.openConversations ?? 0} open conversations`, changeType: 'neutral' },
    { title: 'Campaigns', value: stats?.activeCampaigns, icon: Megaphone, iconBg: 'bg-emerald-500', change: `${stats?.readRate ?? 0}% read rate`, changeType: 'up' },
  ];

  const msgStatCards = [
    { title: 'Delivered', value: stats?.deliveredMessages, icon: CheckCircle, iconBg: 'bg-emerald-500' },
    { title: 'Read', value: stats?.readMessages, icon: Eye, iconBg: 'bg-blue-400' },
    { title: 'Failed', value: stats?.failedMessages, icon: AlertCircle, iconBg: 'bg-red-400' },
    { title: 'Total Messages', value: stats?.totalMessages, icon: Activity, iconBg: 'bg-surface-400' },
  ];

  return (
    <div className="flex flex-col gap-6">

      {/* Header + range filter */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Dashboard</h1>
          <p className="text-sm text-surface-500 mt-0.5">Your workspace overview for the selected period</p>
        </div>
        <div className="flex gap-1 bg-surface-200 rounded-lg p-1">
          {ranges.map(r => (
            <button key={r.value} onClick={() => setRange(r.value)}
              className={cn('px-3 py-1.5 text-xs font-medium rounded-md transition-all', range === r.value ? 'bg-white text-surface-900 shadow-sm' : 'text-surface-500 hover:text-surface-700')}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(c => <StatCard key={c.title} {...c} loading={loading} />)}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Chart */}
        <div className="card card-padding lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-800">Message Activity</h3>
            <div className="flex items-center gap-4 text-xs text-surface-400">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-500 inline-block" />Sent</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />Received</span>
            </div>
          </div>
          {chartLoading ? (
            <div className="skeleton h-48 rounded-lg" />
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="sent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="recv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }} />
                <Area type="monotone" dataKey="sent" stroke="#7c3aed" strokeWidth={2} fill="url(#sent)" dot={false} />
                <Area type="monotone" dataKey="received" stroke="#34d399" strokeWidth={2} fill="url(#recv)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Recent Activity */}
        <div className="card card-padding">
          <h3 className="font-semibold text-surface-800 mb-4">Recent Conversations</h3>
          {activity.length === 0 ? (
            <div className="text-center py-8 text-surface-400 text-sm">No recent activity</div>
          ) : (
            <div className="flex flex-col gap-2">
              {activity.map((conv, i) => (
                <div key={conv._id || i} className="flex items-center gap-3 py-2 border-b border-surface-100 last:border-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-semibold shrink-0">
                    {conv.contact?.name?.[0]?.toUpperCase() || '?'}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-surface-800 truncate">{conv.contact?.name || conv.contact?.phone || 'Unknown'}</p>
                    <p className="text-xs text-surface-400 truncate">{conv.lastMessage || 'No message'}</p>
                  </div>
                  <span className="text-2xs text-surface-400 shrink-0 ml-auto">{timeAgo(conv.lastMessageAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Message sub-stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {msgStatCards.map(c => <StatCard key={c.title} {...c} loading={loading} />)}
      </div>

      {/* Campaign Performance */}
      {campaigns.length > 0 && (
        <div className="card card-padding">
          <h3 className="font-semibold text-surface-800 mb-4">Recent Campaign Performance</h3>
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Campaign</th><th>Sent</th><th>Delivered</th><th>Read</th><th>Failed</th></tr></thead>
              <tbody>
                {campaigns.map(c => (
                  <tr key={c._id}>
                    <td className="font-medium text-surface-800">{c.name}</td>
                    <td>{c.stats?.sent ?? 0}</td>
                    <td className="text-emerald-600">{c.stats?.delivered ?? 0}</td>
                    <td className="text-blue-600">{c.stats?.read ?? 0}</td>
                    <td className="text-red-500">{c.stats?.failed ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
