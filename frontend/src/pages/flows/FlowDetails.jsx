import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ToggleLeft, ToggleRight, Trash2, MessageSquare, HelpCircle, Tag, User, GitBranch, Flag, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import flowService from '../../services/flowService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import Input from '../../components/common/Input';

const NODE_TYPES = [
  { type: 'Send Message', icon: MessageSquare, color: 'bg-brand-100 text-brand-700' },
  { type: 'Ask Question', icon: HelpCircle, color: 'bg-blue-100 text-blue-700' },
  { type: 'Set Tag', icon: Tag, color: 'bg-amber-100 text-amber-700' },
  { type: 'Assign Agent', icon: User, color: 'bg-emerald-100 text-emerald-700' },
  { type: 'Condition', icon: GitBranch, color: 'bg-purple-100 text-purple-700' },
  { type: 'End', icon: Flag, color: 'bg-red-100 text-red-700' },
];

const FlowDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [flow, setFlow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    flowService.getById(id).then(d => setFlow(d.flow)).catch(() => toast.error('Flow not found')).finally(() => setLoading(false));
  }, [id]);

  const handleToggle = async () => {
    const res = await flowService.toggle(id);
    setFlow(res.flow);
    toast.success(`Flow ${res.flow.status === 'active' ? 'activated' : 'deactivated'}`);
  };

  const handleSave = async () => {
    setSaving(true);
    try { const res = await flowService.update(id, flow); setFlow(res.flow); toast.success('Flow saved!'); }
    catch { toast.error('Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this flow?')) return;
    await flowService.remove(id); toast.success('Deleted'); navigate('/flows');
  };

  if (loading) return <Loader fullScreen />;
  if (!flow) return <div className="text-center py-16 text-surface-400">Flow not found</div>;

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/flows')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <div className="flex-1">
          <Input value={flow.name} onChange={e => setFlow(p => ({ ...p, name: e.target.value }))} inputClassName="font-semibold text-surface-900" />
        </div>
        <button onClick={handleToggle} className="btn-ghost p-1">
          {flow.status === 'active' ? <ToggleRight className="w-8 h-8 text-brand-600" /> : <ToggleLeft className="w-8 h-8 text-surface-300" />}
        </button>
        <Button loading={saving} leftIcon={<Save className="w-4 h-4" />} onClick={handleSave}>Save</Button>
        <button onClick={handleDelete} className="btn-ghost btn-icon text-red-400 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
      </div>

      <div className="card card-padding">
        <label className="label">Trigger</label>
        <Input value={flow.trigger} onChange={e => setFlow(p => ({ ...p, trigger: e.target.value }))} />
      </div>

      <div className="flex flex-col gap-3">
        {flow.steps?.map((step, idx) => {
          const nt = NODE_TYPES.find(n => n.type === step.type);
          const Icon = nt?.icon || MessageSquare;
          return (
            <div key={step.id || idx} className="card card-padding">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${nt?.color || ''}`}><Icon className="w-3.5 h-3.5" /></div>
                <span className="text-sm font-medium text-surface-700">Step {idx + 1}: {step.type}</span>
              </div>
              {step.type !== 'End' && (
                <textarea value={step.content}
                  onChange={e => setFlow(p => ({ ...p, steps: p.steps.map((s, i) => i === idx ? { ...s, content: e.target.value } : s) }))}
                  className="input-field resize-none text-sm" rows={2} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FlowDetails;
