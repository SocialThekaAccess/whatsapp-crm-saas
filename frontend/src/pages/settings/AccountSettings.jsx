import React, { useState } from 'react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const AccountSettings = () => {
  const [workspace, setWorkspace] = useState({ name: 'My Business', timezone: 'Asia/Kolkata' });
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [saved, setSaved] = useState('');

  const handleWorkspaceSave = (e) => {
    e.preventDefault();
    // TODO: workspaceService.update(workspace)
    setSaved('workspace');
  };

  const handlePasswordSave = (e) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) return;
    // TODO: authService.changePassword(passwords)
    setSaved('password');
    setPasswords({ current: '', newPass: '', confirm: '' });
  };

  return (
    <div className="flex flex-col gap-8 max-w-lg">
      <h2 className="text-xl font-bold text-gray-800">Account Settings</h2>

      {/* Workspace */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
        <h3 className="font-semibold text-gray-700">Workspace</h3>
        {saved === 'workspace' && <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded">✅ Workspace updated.</div>}
        <form onSubmit={handleWorkspaceSave} className="flex flex-col gap-4">
          <Input label="Workspace Name" name="name" value={workspace.name} onChange={(e) => setWorkspace((p) => ({ ...p, name: e.target.value }))} />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Timezone</label>
            <select value={workspace.timezone} onChange={(e) => setWorkspace((p) => ({ ...p, timezone: e.target.value }))}
              className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
              <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
              <option value="America/New_York">America/New_York (EST)</option>
              <option value="Europe/London">Europe/London (GMT)</option>
              <option value="Asia/Dubai">Asia/Dubai (GST)</option>
            </select>
          </div>
          <Button type="submit" className="self-start">Save Workspace</Button>
        </form>
      </div>

      {/* Password */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col gap-4">
        <h3 className="font-semibold text-gray-700">Change Password</h3>
        {saved === 'password' && <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-2 rounded">✅ Password updated.</div>}
        <form onSubmit={handlePasswordSave} className="flex flex-col gap-4">
          <Input label="Current Password" name="current" type="password" value={passwords.current} onChange={(e) => setPasswords((p) => ({ ...p, current: e.target.value }))} />
          <Input label="New Password" name="newPass" type="password" value={passwords.newPass} onChange={(e) => setPasswords((p) => ({ ...p, newPass: e.target.value }))} />
          <Input label="Confirm New Password" name="confirm" type="password" value={passwords.confirm} onChange={(e) => setPasswords((p) => ({ ...p, confirm: e.target.value }))} />
          <Button type="submit" className="self-start">Update Password</Button>
        </form>
      </div>

      {/* Danger zone */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="font-semibold text-red-700 mb-2">Danger Zone</h3>
        <p className="text-sm text-red-500 mb-3">Deleting your workspace is irreversible. All data will be permanently removed.</p>
        <button className="border border-red-500 text-red-500 px-4 py-2 rounded text-sm hover:bg-red-100 transition-colors">
          Delete Workspace
        </button>
      </div>
    </div>
  );
};

export default AccountSettings;
