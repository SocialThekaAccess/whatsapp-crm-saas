import React, { useEffect, useState } from 'react';
import { Download, Receipt } from 'lucide-react';
import subscriptionService from '../../services/subscriptionService';
import Loader from '../../components/common/Loader';

const Billing = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    subscriptionService.getInvoices()
      .then(d => setInvoices(d.payments || []))
      .catch(() => setInvoices([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="flex flex-col gap-4 md:gap-6 max-w-2xl">
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-surface-900">Billing History</h1>
        <p className="text-xs md:text-sm text-surface-500">All past payments and invoices</p>
      </div>

      <div className="card overflow-hidden">
        {invoices.length === 0 ? (
          <div className="text-center py-14">
            <Receipt className="w-10 h-10 mx-auto text-surface-200 mb-3" />
            <p className="text-surface-400 text-sm">No invoices yet</p>
          </div>
        ) : (
          <div className="divide-y divide-surface-100">
            {invoices.map((inv, i) => (
              <div key={inv._id || i} className="flex items-center gap-3 px-4 py-3">
                <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                  <Receipt className="w-4 h-4 text-brand-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-surface-800 text-sm">{inv.plan?.name || 'Plan'}</p>
                  <p className="text-xs text-surface-400">{inv.paidAt ? new Date(inv.paidAt).toLocaleDateString() : '—'}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-surface-900 text-sm">₹{((inv.amount || 0) / 100).toLocaleString()}</p>
                  <span className="badge-green text-2xs">Paid</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Billing;
