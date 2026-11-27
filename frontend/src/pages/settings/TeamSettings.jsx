import React, { useEffect, useState } from 'react';
import { UserPlus, Trash2, Shield, User, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import workspaceService from '../../services/workspaceService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';

const ROLE_COLORS = { owner: 'badge-brand', manager: 'badge-yellow', agent: 'badge-gray' };

const TeamSettings = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showInvite, setShowInvite] = useState(false);
  const [inviteForm, setInviteForm] = useState({ email: '', role: 'agent' });
  const [inviting, setInviting] = useState(false);

  const fetchMembers = async () => {
    setLoading(true);
    workspaceService.getMembers().then(d => setMembers(d.members || [])).catch(() => toast.error('Failed to load team')).finally(() => setLoading(false));
  };

  useEffect(() => { fetchMembers(); }, []);

  const handleInvite = async () => {
    if (!inviteForm.email) return toast.error('Email is required');
    setInviting(true);
    try {
      await workspaceService.inviteMember(inviteForm);
      toast.success('Member added!');
      setShowInvite(false);
      setInviteForm({ email: '', role: 'agent' });
      fetchMembers();
    } catch (err) { toast.error(err?.message || 'Failed to invite'); }
    finally { setInviting(false); }
  };

  const handleRemove = async (userId) => {
    if (!window.confirm('Remove this team member?')) return;
    await workspaceService.removeMember(userId);
    toast.success('Member removed');
    fetchMembers();
  };

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-surface-900">Team Management</h1>
          <p className="text-sm text-surface-500">{members.length} team members</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" leftIcon={<RefreshCw className="w-3.5 h-3.5" />} onClick={fetchMembers}>Refresh</Button>
          <Button size="sm" leftIcon={<UserPlus className="w-3.5 h-3.5" />} onClick={() => setShowInvite(true)}>Invite Member</Button>
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(3)].map((_, i) => <div key={i} className="skeleton h-14 rounded-xl" />)}</div>
        ) : members.length === 0 ? (
          <div className="text-center py-16 text-surface-400 text-sm">No team members yet</div>
        ) : (
          <div className="divide-y divide-surface-100">
            {members.map(m => (
              <div key={m._id} className="flex items-center gap-3 px-4 py-3">
                <div className="w-9 h-9 rounded-full bg-gradient-brand flex items-center justify-center text-white text-sm font-semibold shrink-0">
                  {m.user?.name?.[0]?.toUpperCase() || '?'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-surface-900 text-sm">{m.user?.name}</p>
                  <p className="text-xs text-surface-400">{m.user?.email}</p>
                </div>
                <span className={`badge ${ROLE_COLORS[m.role] || 'badge-gray'} capitalize`}>{m.role}</span>
                {m.role !== 'owner' && (
                  <button onClick={() => handleRemove(m.user._id)} className="btn-ghost btn-icon p-1.5 text-red-400 hover:bg-red-50">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={showInvite} onClose={() => setShowInvite(false)} title="Invite Team Member">
        <div className="space-y-4">
          <Input label="Email Address" value={inviteForm.email} onChange={e => setInviteForm(p => ({ ...p, email: e.target.value }))}
            placeholder="colleague@company.com" required />
          <div>
            <label className="label">Role</label>
            <select value={inviteForm.role} onChange={e => setInviteForm(p => ({ ...p, role: e.target.value }))} className="input-field capitalize">
              <option value="agent">Agent</option>
              <option value="manager">Manager</option>
            </select>
          </div>
          <div className="p-3 bg-surface-50 rounded-lg text-xs text-surface-500">
            <p><strong>Agent:</strong> Can view and reply to conversations, manage contacts</p>
            <p className="mt-1"><strong>Manager:</strong> Can do everything agents can, plus manage leads and campaigns</p>
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => setShowInvite(false)}>Cancel</Button>
            <Button loading={inviting} onClick={handleInvite}>Add Member</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TeamSettings;
