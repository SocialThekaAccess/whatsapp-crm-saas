import React, { useState, useEffect } from 'react';
import { Save, Smartphone, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import workspaceService from '../../services/workspaceService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

const WhatsAppSettings = () => {
  const [form, setForm] = useState({ phoneNumberId: '', accessToken: '', webhookVerifyToken: '', businessAccountId: '' });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    workspaceService.getCurrent().then(d => {
      const wa = d.workspace?.whatsapp || {};
      setForm({ phoneNumberId: wa.phoneNumberId || '', accessToken: wa.accessToken ? '••••••••••••' : '', webhookVerifyToken: wa.webhookVerifyToken || '', businessAccountId: wa.businessAccountId || '' });
      setConnected(wa.isConnected || false);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!form.phoneNumberId || !form.webhookVerifyToken) return toast.error('Phone Number ID and Webhook Token are required');
    setSaving(true);
    try {
      const payload = { ...form };
      if (payload.accessToken.startsWith('••')) delete payload.accessToken;
      await workspaceService.updateWhatsApp(payload);
      toast.success('WhatsApp settings saved!');
    } catch (err) { toast.error(err?.message || 'Failed to save'); }
    finally { setSaving(false); }
  };

  const field = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  return (
    <div className="flex flex-col gap-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-surface-900">WhatsApp Integration</h1>
        <p className="text-sm text-surface-500 mt-0.5">Connect your WhatsApp Business Account via Meta Cloud API</p>
      </div>

      {/* Status */}
      <div className={`card card-padding flex items-center gap-3 ${connected ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
        {connected ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <AlertCircle className="w-5 h-5 text-amber-500" />}
        <div>
          <p className="font-medium text-surface-900">{connected ? 'WhatsApp Connected' : 'WhatsApp Not Connected'}</p>
          <p className="text-xs text-surface-500">{connected ? 'Your WhatsApp Business account is active' : 'Configure settings below to connect'}</p>
        </div>
      </div>

      {/* Guide */}
      <div className="card card-padding bg-blue-50 border-blue-200">
        <p className="text-sm font-medium text-blue-800 mb-2">Setup Instructions</p>
        <ol className="text-xs text-blue-700 space-y-1 list-decimal list-inside">
          <li>Go to <a href="https://developers.facebook.com" target="_blank" rel="noreferrer" className="underline">Meta for Developers</a> and create an App</li>
          <li>Add WhatsApp product and set up a Business Account</li>
          <li>Get your Phone Number ID and Permanent Access Token</li>
          <li>Set up Webhook URL: <code className="bg-blue-100 px-1 rounded break-all">{import.meta.env.VITE_API_URL || 'https://whatsapp-crm-saas-eight.vercel.app'}/api/webhooks/whatsapp</code></li>
          <li>Use your Webhook Verify Token below when configuring the webhook</li>
        </ol>
      </div>

      <div className="card card-padding space-y-4">
        <h3 className="font-semibold text-surface-800">API Credentials</h3>
        <Input label="Phone Number ID" value={form.phoneNumberId} onChange={field('phoneNumberId')} placeholder="1234567890" required leftIcon={<Smartphone className="w-4 h-4" />} />
        <Input label="Access Token" value={form.accessToken} onChange={field('accessToken')} placeholder="EAAxxxxxxxx…" type="password"
          hint="Your permanent WhatsApp Business API access token from Meta" />
        <Input label="Business Account ID" value={form.businessAccountId} onChange={field('businessAccountId')} placeholder="1234567890" />
        <Input label="Webhook Verify Token" value={form.webhookVerifyToken} onChange={field('webhookVerifyToken')} placeholder="your_custom_token"
          hint="Set the same token when configuring webhook in Meta Developer Console" />
        <div className="pt-2">
          <Button loading={saving} leftIcon={<Save className="w-4 h-4" />} onClick={handleSave}>Save Configuration</Button>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppSettings;
