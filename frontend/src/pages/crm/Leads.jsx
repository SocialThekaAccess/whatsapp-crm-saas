import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2, Edit } from 'lucide-react';
import toast from 'react-hot-toast';
import crmService from '../../services/crmService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';

const STATUSES = ['new', 'contacted', 'qualified', 'won', 'lost'];
const STATUS_COLORS = { new: 'badge-blue', contacted: 'badge-yellow', qualified: 'badge-brand', won: 'badge-green', lost: 'badge-red' };
const EMPTY = { name: '', phone: '', email: '', source: 'manual', status: 'new', value: '', notes: '' };

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const res = await crmService.getLeads(statusFilter ? { status: statusFilter } : {});
      let list = res.leads || [];
      if (search) list = list.filter(l => l.name?.toLowerCase().includes(search.toLowerCase()) || l.phone?.includes(search));
      setLeads(list); setTotal(res.total || list.length);
    } catch { toast.error('Failed to load leads'); }
    finally { setLoading(false); }
  }, [search, statusFilter]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setShowModal(true); };
  const openEdit = (l) => { setEditing(l); setForm({ name: l.name, phone: l.phone || '', email: l.email || '', source: l.source || 'manual', status: l.status, value: l.value || '', notes: l.notes || '' }); setShowModal(true); };
  const field = k => e => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name required');
    setSaving(true);
    try {
      editing ? await crmService.updateLead(editing._id, form) : await crmService.createLead(form);
      toast.success(editing ? 'Updated' : 'Created'); setShowModal(false); fetchLeads();
    } catch (err) { toast.error(err?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => { if (!window.confirm('Delete?')) return; await crmService.deleteLead(id); toast.success('Deleted'); fetchLeads(); };

  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-lg md:text-xl font-semibold text-surface-900">Leads</h1>
          <p className="text-xs md:text-sm text-surface-500">{total} total</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={openCreate}>New Lead</Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        <Input placeholder="Search leads…" value={search} onChange={e => setSearch(e.target.value)} leftIcon={<Search className="w-4 h-4" />} className="w-full sm:w-56" />
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input-field w-full sm:w-36 text-sm">
          <option value="">All Status</option>
          {STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
        </select>
      </div>

      {/* Mobile card view + desktop table */}
      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {loading ? [...Array(4)].map((_, i) => <div key={i} className="card skeleton h-20" />) :
          leads.length === 0 ? <div className="card card-padding text-center py-10 text-surface-400">No leads found</div> :
          leads.map(l => (
            <div key={l._id} className="card card-padding">
              <div className="flex items-start justify-between">
                <div className="min-w-0">
                  <Link to={`/crm/leads/${l._id}`} className="font-semibold text-surface-900 hover:text-brand-600">{l.name}</Link>
                  <p className="text-xs text-surface-400 mt-0.5">{l.phone || l.email || '—'}</p>
                </div>
                <span className={`badge ${STATUS_COLORS[l.status]} capitalize shrink-0 ml-2`}>{l.status}</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex gap-3 text-xs text-surface-500">
                  <span className="capitalize">{l.source}</span>
                  {l.value > 0 && <span className="text-emerald-600 font-semibold">₹{Number(l.value).toLocaleString()}</span>}
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(l)} className="btn-ghost btn-icon p-1.5"><Edit className="w-3.5 h-3.5" /></button>
                  <button onClick={() => handleDelete(l._id)} className="btn-ghost btn-icon p-1.5 text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {/* Desktop table */}
      <div className="card overflow-hidden hidden md:block">
        <div className="overflow-x-auto">
          <table className="table">
            <thead><tr><th>Name</th><th>Phone</th><th>Source</th><th>Status</th><th>Value</th><th>Assigned</th><th></th></tr></thead>
            <tbody>
              {loading ? [...Array(5)].map((_, i) => <tr key={i}>{[...Array(7)].map((_, j) => <td key={j}><div className="skeleton h-4 rounded" /></td>)}</tr>) :
                leads.length === 0 ? <tr><td colSpan={7} className="text-center py-12 text-surface-400">No leads found</td></tr> :
                leads.map(l => (
                  <tr key={l._id}>
                    <td><Link to={`/crm/leads/${l._id}`} className="font-medium text-surface-800 hover:text-brand-600">{l.name}</Link></td>
                    <td className="text-surface-500">{l.phone || '—'}</td>
                    <td className="text-surface-500 capitalize">{l.source || '—'}</td>
                    <td><span className={`badge ${STATUS_COLORS[l.status]}`}>{l.status}</span></td>
                    <td>{l.value ? `₹${Number(l.value).toLocaleString()}` : '—'}</td>
                    <td className="text-surface-500">{l.assignedTo?.name || '—'}</td>
                    <td>
                      <div className="flex gap-1">
                        <button onClick={() => openEdit(l)} className="btn-ghost btn-icon p-1.5"><Edit className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleDelete(l._id)} className="btn-ghost btn-icon p-1.5 text-red-400 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Lead' : 'New Lead'} size="md">
        <div className="space-y-3">
          <Input label="Name" value={form.name} onChange={field('name')} required />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Phone" value={form.phone} onChange={field('phone')} />
            <Input label="Email" value={form.email} onChange={field('email')} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label className="label">Status</label><select value={form.status} onChange={field('status')} className="input-field">{STATUSES.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}</select></div>
            <Input label="Value (₹)" value={form.value} onChange={field('value')} type="number" />
          </div>
          <div><label className="label">Source</label><select value={form.source} onChange={field('source')} className="input-field">{['manual','whatsapp','website','referral','campaign'].map(s => <option key={s} value={s}>{s}</option>)}</select></div>
          <div><label className="label">Notes</label><textarea value={form.notes} onChange={field('notes')} className="input-field resize-none" rows={2} /></div>
          <div className="flex gap-2 justify-end pt-1">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button loading={saving} onClick={handleSave}>{editing ? 'Save' : 'Create'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Leads;
