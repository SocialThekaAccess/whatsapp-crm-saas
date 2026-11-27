import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import authService from '../../services/authService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return toast.error('Enter your email address');
    setLoading(true);
    try {
      await authService.forgotPassword(email);
      setSent(true);
    } catch (err) {
      toast.error(err?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {sent ? (
        <div className="text-center py-4">
          <CheckCircle2 className="w-14 h-14 text-success mx-auto mb-4" />
          <h2 className="text-xl font-heading font-bold text-surface-900 mb-2">Check your inbox</h2>
          <p className="text-sm text-surface-500 mb-6">
            We sent a password reset link to <strong>{email}</strong>. Check your spam folder if you don't see it.
          </p>
          <Button variant="outline" className="w-full" onClick={() => setSent(false)}>
            Try a different email
          </Button>
        </div>
      ) : (
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-heading font-bold text-surface-900">Reset your password</h2>
            <p className="text-sm text-surface-500 mt-1">We'll email you a link to reset it</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Email address" name="email" type="email" value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" required
              leftIcon={<Mail className="w-4 h-4" />} />
            <Button type="submit" loading={loading} className="w-full">
              Send reset link
            </Button>
          </form>
        </div>
      )}
      <Link to="/login" className="flex items-center justify-center gap-2 mt-5 text-sm text-surface-500 hover:text-brand-600">
        <ArrowLeft className="w-4 h-4" /> Back to login
      </Link>
    </div>
  );
};

export default ForgotPassword;
