import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import authService from '../../services/authService';

const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [form, setForm] = useState({ password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8) return toast.error('Password must be 8+ characters');
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    setLoading(true);
    try {
      await authService.resetPassword(token, form.password);
      toast.success('Password reset successfully');
      navigate('/login');
    } catch (err) {
      toast.error(err?.message || 'Reset failed — link may have expired');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="text-center py-4">
        <h2 className="text-xl font-bold text-surface-900 mb-2">Invalid reset link</h2>
        <p className="text-sm text-surface-500 mb-6">This password reset link is invalid or has expired.</p>
        <Link to="/forgot-password" className="btn-primary">Request new link</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-heading font-bold text-surface-900">Set new password</h2>
        <p className="text-sm text-surface-500 mt-1">Choose a strong password</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="New password" name="password" type={showPass ? 'text' : 'password'}
          value={form.password} onChange={handle} placeholder="8+ characters" required
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button type="button" onClick={() => setShowPass((s) => !s)} className="pointer-events-auto text-surface-400">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          } />
        <Input label="Confirm password" name="confirm" type="password"
          value={form.confirm} onChange={handle} placeholder="Repeat password" required
          leftIcon={<Lock className="w-4 h-4" />} />
        <Button type="submit" loading={loading} className="w-full">
          Update password
        </Button>
      </form>
    </div>
  );
};

export default ResetPassword;
