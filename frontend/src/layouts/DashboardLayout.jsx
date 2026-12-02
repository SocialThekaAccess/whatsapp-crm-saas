import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, MessageSquare, MessagesSquare, Users, UserPlus, Target, Zap,
  Workflow, Bot, AlarmClock, Megaphone, FileText, BarChart3, TrendingUp,
  UserCog, CreditCard, Receipt, Settings, Bell, Search,
  PanelLeftClose, PanelLeftOpen, LogOut, CircleDot, Menu, X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { cn } from '../utils/cn';

const navGroups = [
  {
    label: 'Overview',
    items: [{ to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' }],
  },
  {
    label: 'Engage',
    items: [
      { to: '/messaging', icon: MessagesSquare, label: 'Messaging' },
      { to: '/live-chat', icon: MessageSquare, label: 'Live Chat' },
    ],
  },
  {
    label: 'Audience',
    items: [
      { to: '/contacts', icon: Users, label: 'Contacts' },
      { to: '/crm', icon: Target, label: 'CRM' },
      { to: '/crm/leads', icon: UserPlus, label: 'Leads' },
    ],
  },
  {
    label: 'Automate',
    items: [
      { to: '/flows', icon: Workflow, label: 'Flows' },
      { to: '/flows/builder', icon: Bot, label: 'Chatbot Builder' },
      { to: '/followups', icon: AlarmClock, label: 'Follow-ups' },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { to: '/campaigns', icon: Megaphone, label: 'Campaigns' },
      { to: '/templates', icon: FileText, label: 'Templates' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { to: '/reports', icon: BarChart3, label: 'Reports' },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/settings/team', icon: UserCog, label: 'Team' },
      { to: '/subscription', icon: CreditCard, label: 'Subscription' },
      { to: '/subscription/billing', icon: Receipt, label: 'Billing' },
      { to: '/settings/whatsapp', icon: Settings, label: 'Settings' },
    ],
  },
];

const NavItem = ({ item, collapsed, onMobileClose }) => {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onMobileClose}
      className={({ isActive }) =>
        cn('nav-item', isActive && 'nav-item-active', collapsed && 'justify-center px-0')
      }
      title={collapsed ? item.label : undefined}
    >
      <Icon className="nav-icon w-[18px] h-[18px] shrink-0" />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </NavLink>
  );
};

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const { workspace } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();

  // Close mobile drawer on route change
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  // Close mobile drawer on resize to desktop
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const pageTitle = (() => {
    const all = navGroups.flatMap(g => g.items);
    return (all.find(n => location.pathname === n.to) ||
      [...all].sort((a, b) => b.to.length - a.to.length).find(n => location.pathname.startsWith(n.to)))?.label || 'Dashboard';
  })();

  const handleLogout = () => { logout(); navigate('/login'); };

  const SidebarContent = ({ collapsed, onMobileClose }) => (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-[60px] border-b border-surface-200 shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center shrink-0">
          <CircleDot className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div className="overflow-hidden">
            <p className="font-bold text-surface-900 text-[15px] leading-tight whitespace-nowrap">AutoCRM</p>
            <p className="text-2xs text-surface-400 whitespace-nowrap">WhatsApp Automation</p>
          </div>
        )}
        {/* Mobile close button */}
        {onMobileClose && (
          <button onClick={onMobileClose} className="ml-auto lg:hidden btn-ghost btn-icon">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2 px-2">
        {navGroups.map((group) => (
          <div key={group.label}>
            {!collapsed && <p className="nav-group-label">{group.label}</p>}
            {collapsed && <div className="h-3 border-t border-surface-100 my-2 mx-3" />}
            <div className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <NavItem key={item.to} item={item} collapsed={collapsed} onMobileClose={onMobileClose} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom */}
      <div className="shrink-0 border-t border-surface-200 p-2 flex flex-col gap-1">
        {!onMobileClose && (
          <button onClick={() => setCollapsed(c => !c)} className="nav-item hidden lg:flex" title={collapsed ? 'Expand' : 'Collapse'}>
            {collapsed ? <PanelLeftOpen className="w-[18px] h-[18px]" /> : <PanelLeftClose className="w-[18px] h-[18px]" />}
            {!collapsed && <span className="text-xs text-surface-400">Collapse</span>}
          </button>
        )}
        <button onClick={handleLogout} className="nav-item text-red-500 hover:bg-red-50 hover:text-red-600">
          <LogOut className="w-[18px] h-[18px]" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-surface-100 overflow-hidden">

      {/* ── Desktop Sidebar ───────────────────────────────── */}
      <aside className={cn(
        'hidden lg:flex flex-col h-full bg-white border-r border-surface-200 shadow-sidebar transition-[width] duration-300 shrink-0',
        collapsed ? 'w-[68px]' : 'w-[256px]'
      )}>
        <SidebarContent collapsed={collapsed} />
      </aside>

      {/* ── Mobile Overlay ───────────────────────────────── */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          {/* Drawer */}
          <aside className="absolute left-0 top-0 h-full w-[280px] bg-white shadow-modal flex flex-col z-50 animate-slide-in-right">
            <SidebarContent collapsed={false} onMobileClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* ── Main Column ──────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Topbar */}
        <header className="h-[60px] bg-white border-b border-surface-200 flex items-center justify-between px-4 md:px-6 shrink-0 gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile hamburger */}
            <button onClick={() => setMobileOpen(true)} className="lg:hidden btn-ghost btn-icon -ml-1 shrink-0">
              <Menu className="w-5 h-5 text-surface-600" />
            </button>
            <h1 className="text-base md:text-lg font-semibold text-surface-900 truncate">{pageTitle}</h1>
            {workspace?.name && (
              <span className="badge-brand hidden sm:inline-flex whitespace-nowrap">{workspace.name}</span>
            )}
          </div>

          <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
            {/* Search — hidden on mobile */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
              <input type="text" placeholder="Search…" className="input-field w-48 lg:w-64 pl-9 py-1.5 text-sm"
                onKeyDown={e => e.key === 'Enter' && e.target.value && navigate(`/contacts?search=${e.target.value}`)} />
            </div>

            {/* Notifications */}
            <button className="btn-ghost btn-icon relative">
              <Bell className="w-[18px] h-[18px] text-surface-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-600 rounded-full ring-2 ring-white" />
            </button>

            {/* User avatar */}
            <div className="flex items-center gap-2 pl-1.5 md:pl-2 border-l border-surface-200">
              <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-semibold shrink-0">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-surface-800 leading-tight">{user?.name || 'User'}</p>
                <p className="text-2xs text-surface-400 capitalize">{user?.role || 'member'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-surface-100">
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
