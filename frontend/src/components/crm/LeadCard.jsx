import React from 'react';

const LeadCard = ({ lead, onClick }) => {
  const statusColors = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    qualified: 'bg-purple-100 text-purple-700',
    won: 'bg-green-100 text-green-700',
    lost: 'bg-red-100 text-red-700',
  };

  return (
    <div
      onClick={() => onClick?.(lead)}
      className="bg-white rounded-lg border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex items-center justify-between mb-2">
        <h4 className="font-semibold text-gray-800 text-sm">{lead.name}</h4>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[lead.status] || 'bg-gray-100 text-gray-600'}`}>
          {lead.status}
        </span>
      </div>
      <p className="text-xs text-gray-500">{lead.phone}</p>
      <p className="text-xs text-gray-400 mt-1">{lead.source}</p>
      {lead.value && (
        <p className="text-sm font-semibold text-green-600 mt-2">₹{lead.value.toLocaleString()}</p>
      )}
    </div>
  );
};

export default LeadCard;
