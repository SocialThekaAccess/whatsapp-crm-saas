import React, { useEffect, useState } from 'react';
import { Plus, CheckCircle2, Circle, Clock, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import crmService from '../../services/crmService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';

const PRIORITY_COLORS = { high: 'text-red-500', medium: 'text-amber-500', low: 'text-emerald-500' };
const EMPTY_FORM = { title: '', description: '', dueDate: '', priority: 'medium', status: 'pending' };

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    crmService.getTasks().then(d => setTasks(d.tasks || [])).catch(() => toast.error('Failed to load tasks')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchTasks(); }, []);

  const toggleStatus = async (task) => {
    const newStatus = task.status === 'done' ? 'pending' : 'done';
    setTasks(prev => prev.map(t => t._id === task._id ? { ...t, status: newStatus } : t));
    await crmService.updateTask(task._id, { status: newStatus });
  };

  const handleCreate = async () => {
    if (!form.title.trim()) return toast.error('Title is required');
    setSaving(true);
    try {
      await crmService.createTask(form);
      toast.success('Task created');
      setShowModal(false);
      setForm(EMPTY_FORM);
      fetchTasks();
    } catch { toast.error('Failed to create task'); }
    finally { setSaving(false); }
  };

  const field = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  if (loading) return <Loader />;

  const pending = tasks.filter(t => t.status !== 'done');
  const done = tasks.filter(t => t.status === 'done');

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Tasks</h1>
          <p className="text-sm text-surface-500">{pending.length} pending, {done.length} completed</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => setShowModal(true)}>New Task</Button>
      </div>

      <div className="card overflow-hidden">
        {tasks.length === 0 ? (
          <div className="text-center py-16 text-surface-400">No tasks yet. Create your first task!</div>
        ) : (
          <div className="divide-y divide-surface-100">
            {tasks.map(t => {
              const isOverdue = t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done';
              return (
                <div key={t._id} className={`flex items-start gap-3 px-4 py-3 hover:bg-surface-50 ${t.status === 'done' ? 'opacity-50' : ''}`}>
                  <button onClick={() => toggleStatus(t)} className="mt-0.5 shrink-0">
                    {t.status === 'done' ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-surface-300 hover:text-brand-500" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${t.status === 'done' ? 'line-through text-surface-400' : 'text-surface-800'}`}>{t.title}</p>
                    {t.description && <p className="text-xs text-surface-400 mt-0.5">{t.description}</p>}
                    {t.dueDate && (
                      <div className={`flex items-center gap-1 text-xs mt-1 ${isOverdue ? 'text-red-500' : 'text-surface-400'}`}>
                        {isOverdue ? <AlertTriangle className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {new Date(t.dueDate).toLocaleDateString()}
                        {isOverdue && ' — Overdue'}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs font-medium ${PRIORITY_COLORS[t.priority]} capitalize`}>{t.priority}</span>
                  {t.assignedTo && <span className="text-xs badge-gray">{t.assignedTo.name}</span>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Task">
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={field('title')} required />
          <div>
            <label className="label">Description</label>
            <textarea value={form.description} onChange={field('description')} className="input-field resize-none" rows={2} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Due Date" type="date" value={form.dueDate} onChange={field('dueDate')} />
            <div>
              <label className="label">Priority</label>
              <select value={form.priority} onChange={field('priority')} className="input-field capitalize">
                {['low', 'medium', 'high'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button loading={saving} onClick={handleCreate}>Create Task</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Tasks;
