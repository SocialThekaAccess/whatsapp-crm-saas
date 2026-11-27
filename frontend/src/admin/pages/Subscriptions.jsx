import React, { useEffect, useState } from 'react';
import DataTable from '../../components/common/DataTable';

const Subscriptions = () => {
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setSubs([
        { _id: '1', workspace: 'My Business', plan: 'Growth', status: 'active', amount: '₹2,999', renewsOn: '2024-12-01', startedOn: '2024-01-01' },
        { _id: '2', workspace: 'Jane Corp', plan: 'Starter', status: 'active', amount: '₹999', renewsOn: '2024-12-15', startedOn: '2024-02-15' },
        { _id: '3', workspace: 'Bob Ltd', plan: 'Enterprise', status: 'cancelled', amount: '₹9,999', renewsOn: '-', startedOn: '2024-03-01' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const columns = [
    { key: 'workspace', label: 'Workspace' },
    { key: 'plan', label: 'Plan' },
    { key: 'amount', label: 'Amount' },
    { key: 'startedOn', label: 'Started' },
    { key: 'renewsOn', label: 'Renews On' },
    { key: 'status', label: 'Status', render: (v) => (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
        v === 'active' ? 'bg-green-100 text-green-700' :
        v === 'cancelled' ? 'bg-red-100 text-red-600' :
        'bg-yellow-100 text-yellow-700'
      }`}>{v}</span>
    )},
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Subscriptions</h2>
      <div className="flex gap-4">
        {[{ label: 'Active', value: subs.filter((s) => s.status === 'active').length, color: 'text-green-600' },
          { label: 'Cancelled', value: subs.filter((s) => s.status === 'cancelled').length, color: 'text-red-500' }].map((s) => (
          <div key={s.label} className="bg-white border border-gray-200 rounded-xl px-5 py-3">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
      <DataTable columns={columns} data={subs} loading={loading} emptyMessage="No subscriptions found." />
    </div>
  );
};

export default Subscriptions;
