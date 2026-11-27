import React, { useState } from 'react';
import { User, Mail, Phone, Lock, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import authService from '../../services/authService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const Profile = () => {
  const { user, login } = useAuth();
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [pwForm, setPwForm] = useState({ current: '', newPass: '', confirm: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPw, setSavingPw] = useState(false);

  const handleSaveProfile = async () => {
    if (!profile.name.trim()) return toast.error('Name is required');
    setSavingProfile(true);
    try {
      await authService.updateProfile(profile);
      toast.success('Profile updated!');
    } catch (err) { toast.error(err?.message || 'Failed to update profile'); }
    finally { setSavingProfile(false); }
  };

  const handleChangePassword = async () => {
    if (!pwForm.current || !pwForm.newPass) return toast.error('All fields required');
    if (pwForm.newPass !== pwForm.confirm) return toast.error('New passwords do not match');
    if (pwForm.newPass.length < 8) return toast.error('Password must be at least 8 characters');
    setSavingPw(true);
    try {
      await authService.changePassword({ current: pwForm.current, newPass: pwForm.newPass });
      toast.success('Password changed successfully');
      setPwForm({ current: '', newPass: '', confirm: '' });
    } catch (err) { toast.error(err?.message || 'Failed to change password'); }
    finally { setSavingPw(false); }
  };

  return (
    <div className="flex flex-col gap-6 max-w-xl">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">My Profile</h1>
        <p className="text-sm text-surface-500 mt-0.5">Manage your personal account settings</p>
      </div>

      {/* Avatar */}
      <div className="card card-padding flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-brand flex items-center justify-center text-white text-2xl font-bold">
          {user?.name?.[0]?.toUpperCase() || 'U'}
        </div>
        <div>
          <p className="font-semibold text-surface-900">{user?.name}</p>
          <p className="text-sm text-surface-500">{user?.email}</p>
          <span className="badge-brand mt-1 capitalize">{user?.role}</span>
        </div>
      </div>

      {/* Profile form */}
      <div className="card card-padding space-y-4">
        <h3 className="font-semibold text-surface-800">Personal Information</h3>
        <Input label="Full Name" value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))}
          leftIcon={<User className="w-4 h-4" />} required />
        <Input label="Email" value={user?.email || ''} disabled leftIcon={<Mail className="w-4 h-4" />}
          hint="Email cannot be changed" />
        <Input label="Phone Number" value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))}
          leftIcon={<Phone className="w-4 h-4" />} placeholder="+91 98765 43210" />
        <Button loading={savingProfile} leftIcon={<Save className="w-4 h-4" />} onClick={handleSaveProfile}>Save Profile</Button>
      </div>

      {/* Change password */}
      <div className="card card-padding space-y-4">
        <h3 className="font-semibold text-surface-800">Change Password</h3>
        <Input label="Current Password" type="password" value={pwForm.current}
          onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))} leftIcon={<Lock className="w-4 h-4" />} />
        <Input label="New Password" type="password" value={pwForm.newPass}
          onChange={e => setPwForm(p => ({ ...p, newPass: e.target.value }))} placeholder="At least 8 characters" leftIcon={<Lock className="w-4 h-4" />} />
        <Input label="Confirm New Password" type="password" value={pwForm.confirm}
          onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))} leftIcon={<Lock className="w-4 h-4" />} />
        <Button loading={savingPw} variant="secondary" onClick={handleChangePassword}>Update Password</Button>
      </div>
    </div>
  );
};

export default Profile;
