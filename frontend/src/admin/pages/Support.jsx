import React, { useState } from 'react';

const tickets = [
  { _id: '1', user: 'John Doe', subject: 'WhatsApp not connecting', status: 'open', priority: 'high', created: '2024-11-25' },
  { _id: '2', user: 'Jane Smith', subject: 'Campaign not sending', status: 'in_progress', priority: 'medium', created: '2024-11-24' },
  { _id: '3', user: 'Bob Johnson', subject: 'Billing question', status: 'resolved', priority: 'low', created: '2024-11-23' },
];

const statusColors = { open: 'bg-red-100 text-red-600', in_progress: 'bg-yellow-100 text-yellow-700', resolved: 'bg-green-100 text-green-700' };
const priorityColors = { high: 'text-red-500', medium: 'text-yellow-500', low: 'text-gray-400' };

const Support = () => {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? tickets : tickets.filter((t) => t.status === filter);

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-xl font-bold text-gray-800">Support</h2>

      <div className="flex gap-2">
        {['all', 'open', 'in_progress', 'resolved'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors capitalize ${filter === f ? 'bg-gray-800 text-white border-gray-800' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
            {f.replace('_', ' ')}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((ticket) => (
          <div key={ticket._id} className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="font-medium text-gray-800 text-sm">{ticket.subject}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[ticket.status]}`}>{ticket.status.replace('_', ' ')}</span>
              </div>
              <p className="text-xs text-gray-500">By {ticket.user} · {ticket.created}</p>
            </div>
            <span className={`text-xs font-medium capitalize ${priorityColors[ticket.priority]}`}>{ticket.priority}</span>
            <button className="text-sm text-blue-500 hover:underline">View</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Support;
