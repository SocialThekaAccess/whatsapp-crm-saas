import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, MessageSquare, MessagesSquare, Users, UserPlus, Target, Zap,
  Workflow, Bot, Repeat, AlarmClock, Megaphone, FileText, BarChart3, TrendingUp,
  UserCog, CreditCard, Receipt, Settings, ChevronLeft, Bell, Search,
  PanelLeftClose, PanelLeftOpen, LogOut, CircleDot,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWorkspace } from '../context/WorkspaceContext';
import { cn } from '../utils/cn';

const navGroups = [
  {
    label: 'Overview',
    items: [
      { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    ],
  },
  {
    label: 'Engage',
    items: [
      { to: '/messaging', icon: MessagesSquare, label: 'Messaging' },
      { to: '/live-chat', icon: MessageSquare, label: 'Live Chat' },
      { to: '/groups', icon: Users, label: 'WhatsApp Groups' },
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
      { to: '/automation/rules', icon: Zap, label: 'Automation Rules' },
      { to: '/followups', icon: AlarmClock, label: 'Follow-ups' },
    ],
  },
  {
    label: 'Marketing',
    items: [
      { to: '/campaigns', icon: Megaphone, label: 'Campaigns' },
      { to: '/templates', icon: FileText, label: 'Message Templates' },
    ],
  },
  {
    label: 'Analytics',
    items: [
      { to: '/reports', icon: BarChart3, label: 'Reports' },
      { to: '/analytics/performance', icon: TrendingUp, label: 'Performance' },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/settings/team', icon: UserCog, label: 'Team Management' },
      { to: '/subscription', icon: CreditCard, label: 'Subscription' },
      { to: '/subscription/billing', icon: Receipt, label: 'Billing' },
      { to: '/settings', icon: Settings, label: 'Settings' },
    ],
  },
];

const NavItem = ({ item, collapsed }) => {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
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
  const { user, logout } = useAuth();
  const { workspace } = useWorkspace();
  const navigate = useNavigate();
  const location = useLocation();
  const [pageTitle, setPageTitle] = useState('Dashboard');

  useEffect(() => {
    const all = navGroups.flatMap((g) => g.items);
    const match = all.find((n) => location.pathname === n.to) ||
                  [...all].sort((a, b) => b.to.length - a.to.length).find((n) => location.pathname.startsWith(n.to));
    setPageTitle(match?.label || 'Dashboard');
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-surface-100 overflow-hidden">
      {/* ─── Sidebar ─────────────────────────────────────────── */}
      <aside
        className={cn(
          'flex flex-col h-full bg-white border-r border-surface-200 shadow-sidebar transition-[width] duration-300 shrink-0',
          collapsed ? 'w-[68px]' : 'w-[256px]'
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 h-[60px] border-b border-surface-200 shrink-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center shrink-0">
            <CircleDot className="w-4 h-4 text-white" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <p className="font-heading font-bold text-surface-900 text-[15px] leading-tight whitespace-nowrap">AutoCRM</p>
              <p className="text-2xs text-surface-400 whitespace-nowrap">WhatsApp Automation</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2 px-2">
          {navGroups.map((group) => (
            <div key={group.label}>
              {!collapsed && <p className="nav-group-label">{group.label}</p>}
              {collapsed && <div className="h-4 border-t border-surface-100 my-2 mx-3" />}
              <div className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <NavItem key={item.to} item={item} collapsed={collapsed} />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Collapse toggle + logout */}
        <div className="shrink-0 border-t border-surface-200 p-2 flex flex-col gap-1">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="nav-item"
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen className="nav-icon w-[18px] h-[18px]" /> : <PanelLeftClose className="nav-icon w-[18px] h-[18px]" />}
            {!collapsed && <span className="text-xs text-surface-400">Collapse</span>}
          </button>
          <button onClick={handleLogout} className="nav-item text-red-500 hover:bg-red-50 hover:text-red-600">
            <LogOut className="nav-icon w-[18px] h-[18px]" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ─── Main Column ─────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-[60px] bg-white border-b border-surface-200 flex items-center justify-between px-6 shrink-0 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-lg font-semibold text-surface-900 whitespace-nowrap">{pageTitle}</h1>
            {workspace?.name && (
              <span className="badge-brand hidden sm:inline-flex whitespace-nowrap">{workspace.name}</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search…"
                className="input-field w-64 pl-9 py-1.5"
                onKeyDown={(e) => e.key === 'Enter' && e.target.value && navigate(`/contacts?search=${e.target.value}`)}
              />
            </div>

            {/* Notifications */}
            <button className="btn-ghost btn-icon relative" title="Notifications">
              <Bell className="w-[18px] h-[18px] text-surface-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-600 rounded-full ring-2 ring-white" />
            </button>

            {/* User */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-surface-200">
              <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-semibold">
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-medium text-surface-800 leading-tight">{user?.name || 'User'}</p>
                <p className="text-2xs text-surface-400 capitalize">{user?.role || 'member'}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-surface-100">
          <div key={location.pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
