import React from 'react';

const RecentActivity = ({ activities = [] }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Activity</h3>
      {activities.length === 0 ? (
        <p className="text-gray-400 text-sm">No recent activity.</p>
      ) : (
        <ul className="divide-y divide-gray-100">
          {activities.map((item, i) => (
            <li key={i} className="py-3 flex items-start gap-3">
              <span className="text-lg">{item.icon || '📌'}</span>
              <div className="flex-1">
                <p className="text-sm text-gray-700">{item.message}</p>
                <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivity;
