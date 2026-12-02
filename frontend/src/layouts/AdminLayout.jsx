import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, CreditCard, DollarSign, BarChart3,
  HelpCircle, ShieldCheck, LogOut, Package, Building2, Menu, X,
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
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const SidebarContent = ({ onClose }) => (
    <>
      <div className="flex items-center gap-2.5 px-4 h-[60px] border-b border-white/10 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm text-white">Admin Panel</p>
          <p className="text-2xs text-white/40">AutoCRM Platform</p>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {adminNav.map(item => {
          const Icon = item.icon;
          return (
            <NavLink key={item.to} to={item.to} onClick={onClose}
              className={({ isActive }) => cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all mb-0.5',
                isActive ? 'bg-brand-600 text-white' : 'text-white/60 hover:bg-white/10 hover:text-white'
              )}>
              <Icon className="w-[17px] h-[17px] shrink-0" />{item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="p-3 border-t border-white/10">
        <div className="flex items-center gap-2 px-3 py-2 mb-1">
          <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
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
    </>
  );

  return (
    <div className="flex h-screen bg-surface-100 overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-[240px] shrink-0 bg-surface-900 text-white flex-col h-full">
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-[260px] bg-surface-900 flex flex-col z-50">
            <SidebarContent onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="h-[60px] bg-white border-b border-surface-200 px-4 md:px-6 flex items-center gap-3">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden btn-ghost btn-icon -ml-1">
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-base font-semibold text-surface-900">Admin Panel</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-surface-100">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
