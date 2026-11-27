import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause } from 'lucide-react';
import toast from 'react-hot-toast';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import campaignService from '../../services/campaignService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const COLORS = ['#7c3aed', '#059669', '#3b82f6', '#dc2626'];

const CampaignDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    campaignService.getById(id).then(d => setCampaign(d.campaign)).catch(() => toast.error('Campaign not found')).finally(() => setLoading(false));
  }, [id]);

  const handleLaunch = async () => {
    await campaignService.launch(id); toast.success('Campaign launched!');
    setCampaign(p => ({ ...p, status: 'running' }));
  };
  const handlePause = async () => {
    await campaignService.pause(id); toast.success('Campaign paused');
    setCampaign(p => ({ ...p, status: 'paused' }));
  };

  if (loading) return <Loader fullScreen />;
  if (!campaign) return <div className="text-center py-16 text-surface-400">Campaign not found</div>;

  const stats = campaign.stats || {};
  const chartData = [
    { name: 'Sent', value: stats.sent || 0 },
    { name: 'Delivered', value: stats.delivered || 0 },
    { name: 'Read', value: stats.read || 0 },
    { name: 'Failed', value: stats.failed || 0 },
  ].filter(d => d.value > 0);

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/campaigns')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <div className="flex-1">
          <h1 className="text-xl font-semibold text-surface-900">{campaign.name}</h1>
          <span className="badge badge-brand capitalize">{campaign.status}</span>
        </div>
        {campaign.status === 'draft' && <Button onClick={handleLaunch} leftIcon={<Play className="w-4 h-4" />}>Launch</Button>}
        {campaign.status === 'running' && <Button variant="secondary" onClick={handlePause} leftIcon={<Pause className="w-4 h-4" />}>Pause</Button>}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: stats.total || 0, color: 'text-surface-800' },
          { label: 'Sent', value: stats.sent || 0, color: 'text-brand-600' },
          { label: 'Delivered', value: stats.delivered || 0, color: 'text-emerald-600' },
          { label: 'Read', value: stats.read || 0, color: 'text-blue-500' },
        ].map(s => (
          <div key={s.label} className="card card-padding text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-surface-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {chartData.length > 0 && (
          <div className="card card-padding">
            <h3 className="font-semibold text-surface-800 mb-3">Performance Breakdown</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={chartData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                  {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
        <div className="card card-padding">
          <h3 className="font-semibold text-surface-800 mb-3">Campaign Info</h3>
          <div className="space-y-2 text-sm">
            {[
              ['Audience', campaign.audience],
              ['Scheduled', campaign.scheduledAt ? new Date(campaign.scheduledAt).toLocaleString() : '—'],
              ['Started', campaign.startedAt ? new Date(campaign.startedAt).toLocaleString() : '—'],
              ['Completed', campaign.completedAt ? new Date(campaign.completedAt).toLocaleString() : '—'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <span className="text-surface-400">{k}</span>
                <span className="font-medium text-surface-700 capitalize">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-surface-50 rounded-lg">
            <p className="text-xs text-surface-400 mb-1">Message</p>
            <p className="text-sm text-surface-700">{campaign.message}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDetails;
