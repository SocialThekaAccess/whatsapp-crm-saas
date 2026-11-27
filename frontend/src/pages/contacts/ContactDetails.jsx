import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Tag, FileText, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import contactService from '../../services/contactService';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const ContactDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    contactService.getById(id)
      .then(d => setContact(d.contact))
      .catch(() => toast.error('Contact not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this contact?')) return;
    await contactService.remove(id);
    toast.success('Contact deleted');
    navigate('/contacts');
  };

  if (loading) return <Loader fullScreen />;
  if (!contact) return <div className="text-center py-16 text-surface-400">Contact not found</div>;

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/contacts')} className="btn-ghost btn-icon"><ArrowLeft className="w-5 h-5" /></button>
        <h1 className="text-xl font-semibold text-surface-900">Contact Details</h1>
      </div>

      <div className="card card-padding">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xl font-bold">
              {contact.name[0].toUpperCase()}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-surface-900">{contact.name}</h2>
              <p className="text-sm text-surface-500">Added {new Date(contact.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" leftIcon={<Edit className="w-3.5 h-3.5" />} onClick={() => navigate('/contacts')}>Edit</Button>
            <Button variant="danger" size="sm" leftIcon={<Trash2 className="w-3.5 h-3.5" />} onClick={handleDelete}>Delete</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
            <Phone className="w-4 h-4 text-brand-500" />
            <div>
              <p className="text-xs text-surface-400">Phone</p>
              <p className="font-medium text-surface-800">{contact.phone}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
            <Mail className="w-4 h-4 text-brand-500" />
            <div>
              <p className="text-xs text-surface-400">Email</p>
              <p className="font-medium text-surface-800">{contact.email || '—'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
            <Tag className="w-4 h-4 text-brand-500" />
            <div>
              <p className="text-xs text-surface-400">Tags</p>
              <div className="flex flex-wrap gap-1 mt-0.5">
                {contact.tags?.length ? contact.tags.map(t => <span key={t} className="badge-brand">{t}</span>) : <span className="text-surface-400 text-sm">None</span>}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-surface-50 rounded-lg">
            <FileText className="w-4 h-4 text-brand-500" />
            <div>
              <p className="text-xs text-surface-400">Source</p>
              <p className="font-medium text-surface-800 capitalize">{contact.source || 'manual'}</p>
            </div>
          </div>
        </div>

        {contact.notes && (
          <div className="mt-4 p-3 bg-surface-50 rounded-lg">
            <p className="text-xs text-surface-400 mb-1">Notes</p>
            <p className="text-sm text-surface-700">{contact.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactDetails;
