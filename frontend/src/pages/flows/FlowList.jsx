import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Workflow, ToggleLeft, ToggleRight, Trash2, Edit } from 'lucide-react';
import toast from 'react-hot-toast';
import flowService from '../../services/flowService';
import Button from '../../components/common/Button';

const FlowList = () => {
  const [flows, setFlows] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchFlows = useCallback(async () => {
    setLoading(true);
    flowService.getAll().then(d => setFlows(d.flows || [])).catch(() => toast.error('Failed')).finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchFlows(); }, [fetchFlows]);

  const handleToggle = async (flow) => {
    try { const res = await flowService.toggle(flow._id); setFlows(prev => prev.map(f => f._id === flow._id ? res.flow : f)); toast.success(`Flow ${res.flow.status === 'active' ? 'activated' : 'deactivated'}`); }
    catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => { if (!window.confirm('Delete?')) return; await flowService.remove(id); toast.success('Deleted'); fetchFlows(); };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-surface-900">Automation Flows</h1>
          <p className="text-xs md:text-sm text-surface-500">{flows.filter(f => f.status === 'active').length} active</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => navigate('/flows/builder')}>New Flow</Button>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : flows.length === 0 ? (
          <div className="text-center py-14">
            <Workflow className="w-10 h-10 mx-auto text-surface-200 mb-3" />
            <p className="text-surface-400 text-sm">No flows yet.</p>
            <Button size="sm" className="mt-4" onClick={() => navigate('/flows/builder')}>Create Flow</Button>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {flows.map(f => (
              <div key={f._id} className="flex items-center gap-3 px-4 py-3 hover:bg-surface-50">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                  <Workflow className="w-4 h-4 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-surface-900 text-sm truncate">{f.name}</p>
                  <p className="text-xs text-surface-400 truncate">Trigger: {f.trigger} · {f.steps?.length || 0} steps</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`badge hidden sm:inline-flex ${f.status === 'active' ? 'badge-green' : 'badge-gray'}`}>{f.status}</span>
                  <button onClick={() => handleToggle(f)}>
                    {f.status === 'active' ? <ToggleRight className="w-6 h-6 text-brand-600" /> : <ToggleLeft className="w-6 h-6 text-surface-300" />}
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
