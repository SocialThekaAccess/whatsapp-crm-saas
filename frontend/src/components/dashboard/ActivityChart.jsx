import React from 'react';

const ActivityChart = ({ data = [] }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Activity Overview</h3>
      <div className="flex items-end gap-2 h-32">
        {data.length === 0 ? (
          <p className="text-gray-400 text-sm">No activity data available.</p>
        ) : (
          data.map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-1 flex-1">
              <div
                className="w-full bg-green-500 rounded-t"
                style={{ height: `${item.value}%` }}
                title={`${item.label}: ${item.value}`}
              />
              <span className="text-xs text-gray-400">{item.label}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityChart;
