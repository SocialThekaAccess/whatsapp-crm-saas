import React, { useEffect, useState } from 'react';
import DataTable from '../../components/common/DataTable';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { _id: '1', name: 'John Doe', email: 'john@example.com', workspace: 'My Business', plan: 'Growth', status: 'active', joined: '2024-01-10' },
        { _id: '2', name: 'Jane Smith', email: 'jane@example.com', workspace: 'Jane Corp', plan: 'Starter', status: 'active', joined: '2024-02-15' },
        { _id: '3', name: 'Bob Johnson', email: 'bob@example.com', workspace: 'Bob Ltd', plan: 'Enterprise', status: 'suspended', joined: '2024-03-20' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleSuspend = (id) => {
    setUsers((p) => p.map((u) => u._id === id ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' } : u));
    // TODO: adminService.toggleUserStatus(id)
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'workspace', label: 'Workspace' },
    { key: 'plan', label: 'Plan' },
    { key: 'joined', label: 'Joined' },
    { key: 'status', label: 'Status', render: (v) => (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${v === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{v}</span>
    )},
    { key: 'actions', label: '', render: (_, row) => (
      <button onClick={() => handleSuspend(row._id)} className={`text-sm ${row.status === 'active' ? 'text-red-500 hover:underline' : 'text-green-600 hover:underline'}`}>
        {row.status === 'active' ? 'Suspend' : 'Activate'}
      </button>
    )},
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Users Management</h2>
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or email..."
        className="border border-gray-300 rounded px-3 py-2 text-sm w-72 focus:outline-none focus:ring-2 focus:ring-green-500" />
      <DataTable columns={columns} data={filtered} loading={loading} emptyMessage="No users found." />
    </div>
  );
};

export default UsersManagement;
