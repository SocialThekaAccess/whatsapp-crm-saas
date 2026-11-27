import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import crmService from '../../services/crmService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const STATUS_COLORS = { new: 'badge-blue', contacted: 'badge-yellow', qualified: 'badge-brand', won: 'badge-green', lost: 'badge-red' };

const LeadDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crmService.getLeadById(id)
      .then(d => setLead(d.lead))
      .catch(() => toast.error('Lead not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this lead?')) return;
    await crmService.deleteLead(id);
    toast.success('Lead deleted');
    navigate('/crm/leads');
  };

  if (loading) return <Loader fullScreen />;
  if (!lead) return <div className="text-center py-16 text-surface-400">Lead not found</div>;

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/crm/leads')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="text-xl font-semibold text-surface-900">Lead Details</h1>
      </div>
      <div className="card card-padding">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-surface-900">{lead.name}</h2>
            <span className={`badge ${STATUS_COLORS[lead.status]} mt-1`}>{lead.status}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="danger" size="sm" leftIcon={<Trash2 className="w-3.5 h-3.5" />} onClick={handleDelete}>Delete</Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[
            ['Phone', lead.phone], ['Email', lead.email], ['Source', lead.source],
            ['Value', lead.value ? `₹${Number(lead.value).toLocaleString()}` : '—'],
            ['Assigned To', lead.assignedTo?.name || '—'],
            ['Created', new Date(lead.createdAt).toLocaleDateString()],
          ].map(([k, v]) => (
            <div key={k} className="p-3 bg-surface-50 rounded-lg">
              <p className="text-xs text-surface-400">{k}</p>
              <p className="font-medium text-surface-800 capitalize">{v || '—'}</p>
            </div>
          ))}
        </div>
        {lead.notes && (
          <div className="mt-4 p-3 bg-surface-50 rounded-lg">
            <p className="text-xs text-surface-400 mb-1">Notes</p>
            <p className="text-sm text-surface-700">{lead.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadDetails;
