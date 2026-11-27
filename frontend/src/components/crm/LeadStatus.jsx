import React from 'react';

const STATUSES = ['new', 'contacted', 'qualified', 'won', 'lost'];

const statusColors = {
  new: 'bg-blue-500',
  contacted: 'bg-yellow-500',
  qualified: 'bg-purple-500',
  won: 'bg-green-500',
  lost: 'bg-red-500',
};

const LeadStatus = ({ current, onChange }) => {
  return (
    <div className="flex gap-2 flex-wrap">
      {STATUSES.map((status) => (
        <button
          key={status}
          onClick={() => onChange?.(status)}
          className={`px-3 py-1 rounded-full text-xs font-medium text-white capitalize transition-opacity ${statusColors[status]} ${current === status ? 'opacity-100 ring-2 ring-offset-1 ring-gray-400' : 'opacity-50 hover:opacity-80'}`}
        >
          {status}
        </button>
      ))}
    </div>
  );
};

export default LeadStatus;
