import React, { useEffect, useState } from 'react';
import DataTable from '../../components/common/DataTable';

const Billing = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setInvoices([
        { _id: '1', date: '2024-11-01', amount: '₹3,538', plan: 'Growth', status: 'Paid' },
        { _id: '2', date: '2024-10-01', amount: '₹3,538', plan: 'Growth', status: 'Paid' },
        { _id: '3', date: '2024-09-01', amount: '₹3,538', plan: 'Growth', status: 'Paid' },
      ]);
      setLoading(false);
    }, 400);
  }, []);

  const columns = [
    { key: 'date', label: 'Date' },
    { key: 'plan', label: 'Plan' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status', render: (v) => <span className="text-green-600 font-medium text-sm">{v}</span> },
    { key: 'actions', label: '', render: () => <button className="text-blue-500 hover:underline text-sm">Download</button> },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Billing History</h2>
      <DataTable columns={columns} data={invoices} loading={loading} emptyMessage="No invoices found." />
    </div>
  );
};

export default Billing;
