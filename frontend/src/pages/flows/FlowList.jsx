import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Workflow, ToggleLeft, ToggleRight, Trash2, Edit, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import flowService from '../../services/flowService';
import Button from '../../components/common/Button';

const FlowList = () => {
  const [flows, setFlows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchFlows = useCallback(async () => {
    setLoading(true);
    flowService.getAll().then(d => setFlows(d.flows || [])).catch(() => toast.error('Failed to load flows')).finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchFlows(); }, [fetchFlows]);

  const handleToggle = async (flow) => {
    try {
      const res = await flowService.toggle(flow._id);
      setFlows(prev => prev.map(f => f._id === flow._id ? res.flow : f));
      toast.success(`Flow ${res.flow.status === 'active' ? 'activated' : 'deactivated'}`);
    } catch { toast.error('Failed to toggle flow'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this flow?')) return;
    await flowService.remove(id);
    toast.success('Flow deleted');
    fetchFlows();
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Automation Flows</h1>
          <p className="text-sm text-surface-500">{flows.filter(f => f.status === 'active').length} active flows</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={fetchFlows}>Refresh</Button>
          <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => navigate('/flows/builder')}>New Flow</Button>
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
        ) : flows.length === 0 ? (
          <div className="text-center py-16">
            <Workflow className="w-10 h-10 mx-auto text-surface-200 mb-3" />
            <p className="text-surface-400 text-sm">No flows yet. Build your first chatbot flow!</p>
            <Button size="sm" className="mt-4" onClick={() => navigate('/flows/builder')}>Create Flow</Button>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {flows.map(f => (
              <div key={f._id} className="flex items-center gap-4 px-4 py-3 hover:bg-surface-50 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                  <Workflow className="w-4 h-4 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-surface-900">{f.name}</p>
                  <p className="text-xs text-surface-400">Trigger: {f.trigger} · {f.steps?.length || 0} steps</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`badge ${f.status === 'active' ? 'badge-green' : 'badge-gray'}`}>{f.status}</span>
                  <button onClick={() => handleToggle(f)} title={f.status === 'active' ? 'Deactivate' : 'Activate'}>
                    {f.status === 'active'
                      ? <ToggleRight className="w-6 h-6 text-brand-600 hover:text-brand-800" />
                      : <ToggleLeft className="w-6 h-6 text-surface-300 hover:text-surface-500" />}
                  </button>
                  <Link to={`/flows/${f._id}`} className="btn-ghost btn-icon p-1.5"><Edit className="w-4 h-4" /></Link>
                  <button onClick={() => handleDelete(f._id)} className="btn-ghost btn-icon p-1.5 text-red-400 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlowList;
