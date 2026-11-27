import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';

const defaultForm = { name: '', phone: '', email: '', source: '', value: '', notes: '' };

const LeadForm = ({ initialData = {}, onSubmit, onCancel }) => {
  const [form, setForm] = useState({ ...defaultForm, ...initialData });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input label="Name" name="name" value={form.name} onChange={handleChange} placeholder="Lead name" />
      <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" />
      <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="email@example.com" />
      <Input label="Source" name="source" value={form.source} onChange={handleChange} placeholder="WhatsApp, Website..." />
      <Input label="Deal Value (₹)" name="value" type="number" value={form.value} onChange={handleChange} placeholder="0" />
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          placeholder="Additional notes..."
        />
      </div>
      <div className="flex gap-2 justify-end">
        {onCancel && <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>}
        <Button type="submit">Save Lead</Button>
      </div>
    </form>
  );
};

export default LeadForm;
