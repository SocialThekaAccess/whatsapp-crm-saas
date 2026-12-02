import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Play, Pause, Trash2, BarChart2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import campaignService from '../../services/campaignService';
import Button from '../../components/common/Button';
import { cn } from '../../utils/cn';

const STATUS_BADGE = { draft: 'badge-gray', scheduled: 'badge-blue', running: 'badge-yellow', completed: 'badge-green', failed: 'badge-red', paused: 'badge-yellow' };

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchCampaigns = useCallback(async () => {
    setLoading(true);
    try { const res = await campaignService.getAll(); setCampaigns(res.campaigns || []); }
    catch { toast.error('Failed to load campaigns'); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchCampaigns(); }, [fetchCampaigns]);

  const handleLaunch = async (id) => { try { await campaignService.launch(id); toast.success('Campaign launched!'); fetchCampaigns(); } catch (err) { toast.error(err?.message || 'Failed'); } };
  const handlePause = async (id) => { try { await campaignService.pause(id); toast.success('Paused'); fetchCampaigns(); } catch { toast.error('Failed'); } };
  const handleDelete = async (id) => { if (!window.confirm('Delete?')) return; await campaignService.remove(id); toast.success('Deleted'); fetchCampaigns(); };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-surface-900">Campaigns</h1>
          <p className="text-xs md:text-sm text-surface-500">{campaigns.length} total</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={fetchCampaigns} className="hidden sm:flex">Refresh</Button>
          <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => navigate('/campaigns/create')}>New Campaign</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: campaigns.length },
          { label: 'Running', value: campaigns.filter(c => c.status === 'running').length },
          { label: 'Total Sent', value: campaigns.reduce((s, c) => s + (c.stats?.sent || 0), 0).toLocaleString() },
          { label: 'Delivered', value: campaigns.reduce((s, c) => s + (c.stats?.delivered || 0), 0).toLocaleString() },
        ].map(s => (
          <div key={s.label} className="card card-padding">
            <p className="text-xs text-surface-400">{s.label}</p>
            <p className="text-xl md:text-2xl font-bold text-surface-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Campaign List */}
      <div className="flex flex-col gap-3">
        {loading ? (
          [...Array(3)].map((_, i) => <div key={i} className="card skeleton h-20 md:h-24" />)
        ) : campaigns.length === 0 ? (
          <div className="card card-padding text-center py-14 text-surface-400">
            <BarChart2 className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No campaigns yet. Create your first!</p>
          </div>
        ) : campaigns.map(c => (
          <div key={c._id} className="card card-padding">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-surface-900 text-sm md:text-base">{c.name}</h3>
                  <span className={`badge ${STATUS_BADGE[c.status] || 'badge-gray'} capitalize`}>{c.status}</span>
                </div>
                <p className="text-xs text-surface-400 mt-1 truncate">{c.message?.substring(0, 60)}…</p>
                <div className="flex flex-wrap gap-3 mt-2 text-xs text-surface-500">
                  <span>Total: <strong>{c.stats?.total || 0}</strong></span>
                  <span className="text-brand-600">Sent: <strong>{c.stats?.sent || 0}</strong></span>
                  <span className="text-emerald-600">Delivered: <strong>{c.stats?.delivered || 0}</strong></span>
                  <span className="text-red-500">Failed: <strong>{c.stats?.failed || 0}</strong></span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap shrink-0">
                <Link to={`/campaigns/${c._id}`} className="btn btn-secondary btn-sm">
                  <BarChart2 className="w-3.5 h-3.5" /><span className="hidden sm:inline">Details</span>
                </Link>
                {c.status === 'draft' && (
                  <button onClick={() => handleLaunch(c._id)} className="btn btn-primary btn-sm">
                    <Play className="w-3.5 h-3.5" /><span className="hidden sm:inline">Launch</span>
                  </button>
                )}
                {c.status === 'running' && (
                  <button onClick={() => handlePause(c._id)} className="btn btn-secondary btn-sm">
                    <Pause className="w-3.5 h-3.5" /><span className="hidden sm:inline">Pause</span>
                  </button>
                )}
                <button onClick={() => handleDelete(c._id)} className="btn-ghost btn-icon p-2 text-red-400 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Campaigns;
