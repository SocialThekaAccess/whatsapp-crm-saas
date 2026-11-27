import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Upload, Trash2, Edit, Phone, Mail, Tag, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import contactService from '../../services/contactService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';

const EMPTY_FORM = { name: '', phone: '', email: '', tags: '', notes: '' };

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const limit = 20;

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await contactService.getAll({ search, page, limit });
      setContacts(res.contacts || []);
      setTotal(res.total || 0);
    } catch {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => { fetchContacts(); }, [fetchContacts]);

  const openCreate = () => { setEditing(null); setForm(EMPTY_FORM); setShowModal(true); };
  const openEdit = (c) => {
    setEditing(c);
    setForm({ name: c.name, phone: c.phone, email: c.email || '', tags: c.tags?.join(', ') || '', notes: c.notes || '' });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name.trim() || !form.phone.trim()) return toast.error('Name and phone are required');
    setSaving(true);
    try {
      const payload = { ...form, tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [] };
      if (editing) {
        await contactService.update(editing._id, payload);
        toast.success('Contact updated');
      } else {
        await contactService.create(payload);
        toast.success('Contact added');
      }
      setShowModal(false);
      fetchContacts();
    } catch (err) {
      toast.error(err?.message || 'Failed to save contact');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this contact?')) return;
    try {
      await contactService.remove(id);
      toast.success('Contact deleted');
      fetchContacts();
    } catch {
      toast.error('Failed to delete contact');
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Contacts</h1>
          <p className="text-sm text-surface-500 mt-0.5">{total} total contacts</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={fetchContacts}>Refresh</Button>
          <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={openCreate}>Add Contact</Button>
        </div>
      </div>

      {/* Search */}
      <div className="card card-padding">
        <Input placeholder="Search by name or phone…" value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }}
          leftIcon={<Search className="w-4 h-4" />} className="max-w-xs" />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Tags</th>
                <th>Added</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    {[...Array(6)].map((_, j) => (
                      <td key={j}><div className="skeleton h-4 rounded w-full" /></td>
                    ))}
                  </tr>
                ))
              ) : contacts.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-surface-400">No contacts found</td></tr>
              ) : contacts.map(c => (
                <tr key={c._id}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center text-xs font-semibold">
                        {c.name[0].toUpperCase()}
                      </div>
                      <Link to={`/contacts/${c._id}`} className="font-medium text-surface-800 hover:text-brand-600">{c.name}</Link>
                    </div>
                  </td>
                  <td><span className="flex items-center gap-1.5 text-surface-600"><Phone className="w-3 h-3" />{c.phone}</span></td>
                  <td><span className="flex items-center gap-1.5 text-surface-500 text-xs"><Mail className="w-3 h-3" />{c.email || '—'}</span></td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {c.tags?.length ? c.tags.map(t => (
                        <span key={t} className="badge-brand text-2xs">{t}</span>
                      )) : <span className="text-surface-300 text-xs">—</span>}
                    </div>
                  </td>
                  <td className="text-surface-400 text-xs">{new Date(c.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-1">
                      <button onClick={() => openEdit(c)} className="btn-ghost btn-icon p-1.5" title="Edit"><Edit className="w-3.5 h-3.5" /></button>
                      <button onClick={() => handleDelete(c._id)} className="btn-ghost btn-icon p-1.5 text-red-400 hover:bg-red-50" title="Delete"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-surface-100">
            <span className="text-xs text-surface-400">Page {page} of {totalPages}</span>
            <div className="flex gap-1">
              <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
              <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editing ? 'Edit Contact' : 'Add Contact'} size="md">
        <div className="space-y-4">
          <Input label="Full Name" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="John Doe" required />
          <Input label="Phone Number" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+91 9876543210" required />
          <Input label="Email (optional)" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="john@example.com" />
          <Input label="Tags (comma separated)" value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} placeholder="lead, customer" leftIcon={<Tag className="w-4 h-4" />} />
          <div>
            <label className="label">Notes</label>
            <textarea value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
              className="input-field resize-none" rows={3} placeholder="Add any notes…" />
          </div>
          <div className="flex gap-2 justify-end pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button loading={saving} onClick={handleSave}>{editing ? 'Save Changes' : 'Add Contact'}</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Contacts;
