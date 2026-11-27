import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, CreditCard, DollarSign, BarChart3,
  HelpCircle, ShieldCheck, LogOut, CircleDot, Package, Building2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils/cn';

const adminNav = [
  { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/users', icon: Users, label: 'Users' },
  { to: '/admin/workspaces', icon: Building2, label: 'Workspaces' },
  { to: '/admin/plans', icon: Package, label: 'Plans' },
  { to: '/admin/subscriptions', icon: CreditCard, label: 'Subscriptions' },
  { to: '/admin/payments', icon: DollarSign, label: 'Payments' },
  { to: '/admin/revenue', icon: BarChart3, label: 'Revenue' },
  { to: '/admin/support', icon: HelpCircle, label: 'Support' },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="flex h-screen bg-surface-100 overflow-hidden">
      <aside className="w-[240px] shrink-0 bg-surface-900 text-white flex flex-col h-full">
        <div className="flex items-center gap-2.5 px-4 h-[60px] border-b border-white/10">
          <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-white">Admin Panel</p>
            <p className="text-2xs text-white/40">AutoCRM Platform</p>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.to} to={item.to}
                className={({ isActive }) =>
                  cn('flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all mb-0.5',
                    isActive ? 'bg-brand-600 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white')
                }
              >
                <Icon className="w-[17px] h-[17px] shrink-0" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-2 px-3 py-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">{user?.name}</p>
              <p className="text-2xs text-white/40">Super Admin</p>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-white/10 transition-colors">
            <LogOut className="w-[17px] h-[17px]" /><span>Logout</span>
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-[60px] bg-white border-b border-surface-200 px-6 flex items-center">
          <h1 className="text-base font-semibold text-surface-900">Admin Panel</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-6 bg-surface-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default AdminLayout;
