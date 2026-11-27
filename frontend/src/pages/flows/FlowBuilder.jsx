import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Plus, Trash2, Save, GripVertical, MessageSquare, HelpCircle, Tag, User, GitBranch, Clock, Flag, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import flowService from '../../services/flowService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const NODE_TYPES = [
  { type: 'Send Message', icon: MessageSquare, color: 'bg-brand-100 text-brand-700', label: 'Send Message' },
  { type: 'Ask Question', icon: HelpCircle, color: 'bg-blue-100 text-blue-700', label: 'Ask Question' },
  { type: 'Set Tag', icon: Tag, color: 'bg-amber-100 text-amber-700', label: 'Set Tag' },
  { type: 'Assign Agent', icon: User, color: 'bg-emerald-100 text-emerald-700', label: 'Assign Agent' },
  { type: 'Condition', icon: GitBranch, color: 'bg-purple-100 text-purple-700', label: 'Condition' },
  { type: 'End', icon: Flag, color: 'bg-red-100 text-red-700', label: 'End Flow' },
];

const TRIGGERS = [
  'New Contact', 'Any Message', 'Keyword: hello', 'Keyword: hi', 'Keyword: pricing',
  'Keyword: help', 'Keyword: start', 'Keyword: menu',
];

const NodeTypeIcon = ({ type }) => {
  const nt = NODE_TYPES.find(n => n.type === type);
  if (!nt) return null;
  const Icon = nt.icon;
  return <div className={`w-6 h-6 rounded flex items-center justify-center ${nt.color}`}><Icon className="w-3.5 h-3.5" /></div>;
};

const FlowBuilder = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [trigger, setTrigger] = useState('New Contact');
  const [steps, setSteps] = useState([{ id: 1, type: 'Send Message', content: 'Welcome! How can I help you today? 😊', options: {} }]);
  const [saving, setSaving] = useState(false);
  const [customTrigger, setCustomTrigger] = useState('');

  const addStep = (type) => {
    const id = Date.now();
    setSteps(prev => [...prev, { id, type, content: '', options: {} }]);
  };

  const updateStep = (id, key, value) => {
    setSteps(prev => prev.map(s => s.id === id ? { ...s, [key]: value } : s));
  };

  const removeStep = (id) => {
    setSteps(prev => prev.filter(s => s.id !== id));
  };

  const moveStep = (idx, dir) => {
    const arr = [...steps];
    const to = idx + dir;
    if (to < 0 || to >= arr.length) return;
    [arr[idx], arr[to]] = [arr[to], arr[idx]];
    setSteps(arr);
  };

  const handleSave = async () => {
    if (!name.trim()) return toast.error('Flow name is required');
    if (steps.length === 0) return toast.error('Add at least one step');
    setSaving(true);
    try {
      const finalTrigger = trigger === '__custom__' ? customTrigger : trigger;
      await flowService.create({ name, trigger: finalTrigger, steps });
      toast.success('Flow saved!');
      navigate('/flows');
    } catch (err) { toast.error(err?.message || 'Failed to save flow'); }
    finally { setSaving(false); }
  };

  return (
    <div className="flex flex-col gap-4 h-[calc(100vh-9rem)]">
      {/* Header */}
      <div className="flex items-center gap-3 shrink-0">
        <button onClick={() => navigate('/flows')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <div className="flex-1">
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Flow name, e.g. Welcome Bot"
            className="max-w-xs" inputClassName="font-semibold text-surface-900" />
        </div>
        <Button loading={saving} leftIcon={<Save className="w-4 h-4" />} onClick={handleSave}>Save Flow</Button>
      </div>

      <div className="flex gap-4 flex-1 overflow-hidden">
        {/* Left panel - settings + node picker */}
        <div className="w-64 shrink-0 flex flex-col gap-4 overflow-y-auto">
          <div className="card card-padding">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide mb-2">Trigger</p>
            <select value={trigger} onChange={e => setTrigger(e.target.value)} className="input-field text-sm">
              {TRIGGERS.map(t => <option key={t} value={t}>{t}</option>)}
              <option value="__custom__">Custom keyword…</option>
            </select>
            {trigger === '__custom__' && (
              <Input value={customTrigger} onChange={e => setCustomTrigger(e.target.value)}
                placeholder="Keyword: your_word" className="mt-2" />
            )}
          </div>

          <div className="card card-padding">
            <p className="text-xs font-semibold text-surface-500 uppercase tracking-wide mb-3">Add Step</p>
            <div className="space-y-1">
              {NODE_TYPES.map(nt => {
                const Icon = nt.icon;
                return (
                  <button key={nt.type} onClick={() => addStep(nt.type)}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-surface-600 hover:bg-surface-50 hover:text-surface-900 transition-colors text-left">
                    <div className={`w-6 h-6 rounded flex items-center justify-center ${nt.color}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    {nt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flow canvas */}
        <div className="flex-1 overflow-y-auto">
          {steps.length === 0 ? (
            <div className="card card-padding h-full flex items-center justify-center text-surface-300">
              <div className="text-center">
                <Plus className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p className="text-sm">Add steps from the left panel</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Trigger node */}
              <div className="card card-padding border-brand-200 bg-brand-50 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center shrink-0">
                  <Flag className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-xs text-brand-500 font-medium">TRIGGER</p>
                  <p className="text-sm font-semibold text-brand-700">{trigger === '__custom__' ? customTrigger || 'Custom trigger' : trigger}</p>
                </div>
              </div>

              {steps.map((step, idx) => {
                const nt = NODE_TYPES.find(n => n.type === step.type);
                const Icon = nt?.icon || MessageSquare;
                return (
                  <div key={step.id} className="card card-padding">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${nt?.color || 'bg-surface-100'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium text-surface-800 text-sm flex-1">Step {idx + 1}: {step.type}</span>
                      <div className="flex gap-1">
                        <button onClick={() => moveStep(idx, -1)} disabled={idx === 0} className="btn-ghost btn-icon p-1 text-xs disabled:opacity-30">↑</button>
                        <button onClick={() => moveStep(idx, 1)} disabled={idx === steps.length - 1} className="btn-ghost btn-icon p-1 text-xs disabled:opacity-30">↓</button>
                        <button onClick={() => removeStep(step.id)} className="btn-ghost btn-icon p-1 text-red-400 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>

                    {step.type !== 'End' && (
                      <textarea value={step.content} onChange={e => updateStep(step.id, 'content', e.target.value)}
                        className="input-field resize-none text-sm" rows={step.type === 'Ask Question' ? 3 : 2}
                        placeholder={
                          step.type === 'Send Message' ? 'Enter message to send…' :
                          step.type === 'Ask Question' ? 'Enter question to ask…' :
                          step.type === 'Set Tag' ? 'Tag name, e.g. hot-lead' :
                          step.type === 'Assign Agent' ? 'Agent email or ID…' :
                          step.type === 'Condition' ? 'Condition logic, e.g. reply contains "yes"' : ''
                        } />
                    )}
                    {step.type === 'End' && (
                      <p className="text-sm text-surface-400 italic">Flow ends here. User is handed over to live chat.</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlowBuilder;
