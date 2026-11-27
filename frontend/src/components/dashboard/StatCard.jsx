import React from 'react';

const StatCard = ({ title, value, icon, change, changeType = 'neutral' }) => {
  const changeColors = {
    up: 'text-green-600',
    down: 'text-red-500',
    neutral: 'text-gray-500',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        {icon && <span className="text-2xl">{icon}</span>}
      </div>
      <div className="text-3xl font-bold text-gray-800">{value}</div>
      {change && (
        <div className={`text-xs font-medium ${changeColors[changeType]}`}>
          {changeType === 'up' ? '▲' : changeType === 'down' ? '▼' : ''} {change}
        </div>
      )}
    </div>
  );
};

export default StatCard;
