import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Megaphone } from 'lucide-react';
import toast from 'react-hot-toast';
import campaignService from '../../services/campaignService';
import contactService from '../../services/contactService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const CreateCampaign = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', message: '', audience: 'all', scheduledAt: '' });
  const [contacts, setContacts] = useState([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    contactService.getAll({ limit: 1000 }).then(d => setContacts(d.contacts || [])).catch(() => {});
  }, []);

  const field = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.message) return toast.error('Name and message are required');
    setSaving(true);
    try {
      await campaignService.create(form);
      toast.success('Campaign created!');
      navigate('/campaigns');
    } catch (err) { toast.error(err?.message || 'Failed to create campaign'); }
    finally { setSaving(false); }
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/campaigns')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="text-xl font-semibold text-surface-900">Create Campaign</h1>
      </div>

      <form onSubmit={handleSubmit} className="card card-padding space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-surface-100">
          <div className="w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center">
            <Megaphone className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <p className="font-semibold text-surface-900">Campaign Details</p>
            <p className="text-xs text-surface-400">Fill in the details to create your WhatsApp campaign</p>
          </div>
        </div>

        <Input label="Campaign Name" value={form.name} onChange={field('name')} placeholder="e.g. Diwali Offer 2024" required />

        <div>
          <label className="label">Message <span className="text-red-500">*</span></label>
          <textarea value={form.message} onChange={field('message')} required rows={5}
            className="input-field resize-none"
            placeholder="Hi {name}, we have an exclusive offer for you! 🎉&#10;&#10;Use code SAVE20 to get 20% off on your next purchase.&#10;&#10;Valid till 31st Dec 2024." />
          <p className="text-xs text-surface-400 mt-1">{form.message.length} characters</p>
        </div>

        <div>
          <label className="label">Target Audience</label>
          <select value={form.audience} onChange={field('audience')} className="input-field">
            <option value="all">All Contacts ({contacts.length})</option>
            <option value="leads">Leads only</option>
            <option value="customers">Customers only</option>
          </select>
        </div>

        <div>
          <label className="label">Schedule (optional)</label>
          <Input type="datetime-local" value={form.scheduledAt} onChange={field('scheduledAt')}
            hint="Leave empty to save as draft and launch manually" />
        </div>

        <div className="flex gap-3 pt-2">
          <Button variant="secondary" type="button" onClick={() => navigate('/campaigns')}>Cancel</Button>
          <Button type="submit" loading={saving} leftIcon={<Megaphone className="w-4 h-4" />}>
            {form.scheduledAt ? 'Schedule Campaign' : 'Save as Draft'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CreateCampaign;
