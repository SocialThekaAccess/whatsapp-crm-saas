import React, { useEffect, useState } from 'react';
import DataTable from '../../components/common/DataTable';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPayments([
        { _id: '1', workspace: 'My Business', amount: '₹3,538', plan: 'Growth', method: 'Razorpay', status: 'success', date: '2024-11-01' },
        { _id: '2', workspace: 'Jane Corp', amount: '₹1,178', plan: 'Starter', method: 'Razorpay', status: 'success', date: '2024-11-02' },
        { _id: '3', workspace: 'TechStartup', amount: '₹11,798', plan: 'Enterprise', method: 'Razorpay', status: 'failed', date: '2024-11-03' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const columns = [
    { key: 'workspace', label: 'Workspace' },
    { key: 'plan', label: 'Plan' },
    { key: 'amount', label: 'Amount' },
    { key: 'method', label: 'Method' },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status', render: (v) => (
      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${v === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>{v}</span>
    )},
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Payments</h2>
      <DataTable columns={columns} data={payments} loading={loading} emptyMessage="No payments found." />
    </div>
  );
};

export default Payments;
