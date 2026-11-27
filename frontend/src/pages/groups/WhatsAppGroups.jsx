import React, { useState, useEffect } from 'react';
import DataTable from '../../components/common/DataTable';

const WhatsAppGroups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: fetch from chatService.getGroups
    setTimeout(() => {
      setGroups([
        { _id: '1', name: 'Sales Team', members: 12, createdAt: '2024-01-10' },
        { _id: '2', name: 'Support Group', members: 8, createdAt: '2024-02-15' },
        { _id: '3', name: 'VIP Customers', members: 45, createdAt: '2024-03-20' },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  const columns = [
    { key: 'name', label: 'Group Name' },
    { key: 'members', label: 'Members' },
    { key: 'createdAt', label: 'Created' },
    {
      key: 'actions', label: 'Actions',
      render: (_, row) => (
        <button className="text-green-600 hover:underline text-sm">View</button>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">WhatsApp Groups</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded text-sm hover:bg-green-700 transition-colors">
          + Sync Groups
        </button>
      </div>
      <DataTable columns={columns} data={groups} loading={loading} emptyMessage="No groups found. Sync your WhatsApp account." />
    </div>
  );
};

export default WhatsAppGroups;
