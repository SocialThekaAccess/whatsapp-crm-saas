import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Building2, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', workspaceName: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handle = (e) => { setForm((p) => ({ ...p, [e.target.name]: e.target.value })); setErrors((p) => ({ ...p, [e.target.name]: '' })); };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters';
    if (!form.workspaceName.trim()) e.workspaceName = 'Workspace name is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Welcome aboard 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-heading font-bold text-surface-900">Create your account</h2>
        <p className="text-sm text-surface-500 mt-1">Start your 14-day free trial — no card required</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Full name" name="name" value={form.name} onChange={handle}
          placeholder="John Doe" required error={errors.name}
          leftIcon={<User className="w-4 h-4" />} />
        <Input label="Work email" name="email" type="email" value={form.email} onChange={handle}
          placeholder="you@company.com" required error={errors.email}
          leftIcon={<Mail className="w-4 h-4" />} />
        <Input label="Workspace name" name="workspaceName" value={form.workspaceName} onChange={handle}
          placeholder="My Business" required error={errors.workspaceName}
          leftIcon={<Building2 className="w-4 h-4" />}
          hint="This will be your company's workspace on the platform" />
        <Input label="Password" name="password" type={showPass ? 'text' : 'password'}
          value={form.password} onChange={handle} placeholder="8+ characters" required error={errors.password}
          leftIcon={<Lock className="w-4 h-4" />}
          rightIcon={
            <button type="button" onClick={() => setShowPass((s) => !s)} className="pointer-events-auto text-surface-400 hover:text-surface-600">
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          } />

        <Button type="submit" loading={loading} className="w-full mt-2">
          Create free account
        </Button>
      </form>

      <p className="text-center text-sm text-surface-500 mt-5">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
