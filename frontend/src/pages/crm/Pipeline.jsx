import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import crmService from '../../services/crmService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const COLUMNS = [
  { key: 'new', label: 'New', color: 'bg-blue-100 text-blue-700', headerBg: 'bg-blue-500' },
  { key: 'contacted', label: 'Contacted', color: 'bg-yellow-100 text-yellow-700', headerBg: 'bg-yellow-500' },
  { key: 'qualified', label: 'Qualified', color: 'bg-brand-100 text-brand-700', headerBg: 'bg-brand-500' },
  { key: 'won', label: 'Won', color: 'bg-emerald-100 text-emerald-700', headerBg: 'bg-emerald-500' },
  { key: 'lost', label: 'Lost', color: 'bg-red-100 text-red-700', headerBg: 'bg-red-400' },
];

const Pipeline = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crmService.getLeads()
      .then(d => setLeads(d.leads || []))
      .catch(() => toast.error('Failed to load pipeline'))
      .finally(() => setLoading(false));
  }, []);

  const handleDrop = async (leadId, newStatus) => {
    setLeads(prev => prev.map(l => l._id === leadId ? { ...l, status: newStatus } : l));
    try {
      await crmService.updateLead(leadId, { status: newStatus });
      toast.success(`Lead moved to ${newStatus}`);
    } catch {
      toast.error('Failed to update lead');
    }
  };

  if (loading) return <Loader />;

  const grouped = COLUMNS.reduce((acc, col) => {
    acc[col.key] = leads.filter(l => l.status === col.key);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Sales Pipeline</h1>
          <p className="text-sm text-surface-500">{leads.length} total leads</p>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 -mx-1 px-1">
        {COLUMNS.map(col => (
          <div key={col.key}
            className="flex flex-col min-w-[240px] sm:min-w-[260px] max-w-[260px] bg-surface-100 rounded-xl overflow-hidden flex-shrink-0"
            onDragOver={e => e.preventDefault()}
            onDrop={e => { e.preventDefault(); const id = e.dataTransfer.getData('leadId'); handleDrop(id, col.key); }}>
            {/* Column header */}
            <div className={`${col.headerBg} px-3 py-2.5 flex items-center justify-between`}>
              <span className="text-sm font-semibold text-white">{col.label}</span>
              <span className="text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">{grouped[col.key].length}</span>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2 p-2 min-h-[200px]">
              {grouped[col.key].map(lead => (
                <div key={lead._id} draggable
                  onDragStart={e => e.dataTransfer.setData('leadId', lead._id)}
                  className="card card-padding cursor-grab active:cursor-grabbing hover:shadow-card-hover transition-shadow">
                  <p className="font-medium text-surface-800 text-sm">{lead.name}</p>
                  <p className="text-xs text-surface-400 mt-0.5">{lead.phone || lead.email || '—'}</p>
                  {lead.value > 0 && <p className="text-xs text-emerald-600 font-semibold mt-1.5">₹{Number(lead.value).toLocaleString()}</p>}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-2xs text-surface-400 capitalize">{lead.source}</span>
                    {lead.assignedTo && <span className="text-2xs badge-gray">{lead.assignedTo.name}</span>}
                  </div>
                </div>
              ))}
              {grouped[col.key].length === 0 && (
                <div className="flex-1 flex items-center justify-center text-xs text-surface-300 py-8">Drop leads here</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pipeline;
