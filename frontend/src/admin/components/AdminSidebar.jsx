import React from 'react';
import { NavLink } from 'react-router-dom';

const adminNav = [
  { to: '/admin/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/admin/users', icon: '👥', label: 'Users' },
  { to: '/admin/plans', icon: '📋', label: 'Plans' },
  { to: '/admin/subscriptions', icon: '💳', label: 'Subscriptions' },
  { to: '/admin/payments', icon: '💰', label: 'Payments' },
  { to: '/admin/revenue', icon: '📈', label: 'Revenue' },
  { to: '/admin/support', icon: '🛟', label: 'Support' },
];

const AdminSidebar = () => {
  return (
    <aside className="w-56 bg-gray-900 text-white flex flex-col h-full shrink-0">
      <div className="px-5 py-4 border-b border-gray-700">
        <span className="font-bold text-green-400 text-sm tracking-wide">WA CRM — Admin</span>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        {adminNav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-5 py-2.5 text-sm transition-colors ${
                isActive ? 'bg-gray-700 text-green-400 font-medium border-r-2 border-green-400' : 'text-gray-300 hover:bg-gray-800'
              }`
            }
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default AdminSidebar;
