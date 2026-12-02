import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, LayoutDashboard, CheckSquare, TrendingUp, Users, Award } from 'lucide-react';
import crmService from '../../services/crmService';

const CRM = () => {
  const [stats, setStats] = useState({ total: 0, won: 0, lost: 0, new: 0 });

  useEffect(() => {
    crmService.getLeads().then(d => {
      const leads = d.leads || [];
      setStats({
        total: d.total || leads.length,
        won: leads.filter(l => l.status === 'won').length,
        lost: leads.filter(l => l.status === 'lost').length,
        new: leads.filter(l => l.status === 'new').length,
      });
    }).catch(() => {});
  }, []);

  const sections = [
    { to: '/crm/leads', icon: Target, title: 'Leads', desc: 'Manage and track all your sales leads', color: 'bg-brand-500', stat: stats.total, statLabel: 'total leads' },
    { to: '/crm/pipeline', icon: LayoutDashboard, title: 'Pipeline', desc: 'Visual Kanban board for your sales pipeline', color: 'bg-amber-500', stat: stats.new, statLabel: 'new leads' },
    { to: '/crm/tasks', icon: CheckSquare, title: 'Tasks', desc: 'Follow-up reminders and task management', color: 'bg-emerald-500', stat: null, statLabel: null },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-lg md:text-xl font-semibold text-surface-900">CRM</h1>
        <p className="text-sm text-surface-500 mt-0.5">Customer Relationship Management</p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Leads', value: stats.total, icon: Target, color: 'text-brand-500 bg-brand-50' },
          { label: 'Won', value: stats.won, icon: Award, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Lost', value: stats.lost, icon: TrendingUp, color: 'text-red-500 bg-red-50' },
          { label: 'New', value: stats.new, icon: Users, color: 'text-blue-500 bg-blue-50' },
        ].map(s => (
          <div key={s.label} className="card card-padding flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl font-bold text-surface-900">{s.value}</p>
              <p className="text-xs text-surface-500">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sections.map(s => (
          <Link key={s.to} to={s.to} className="card card-padding card-hover group">
            <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-4`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-semibold text-surface-900 mb-1">{s.title}</h3>
            <p className="text-sm text-surface-500 mb-3">{s.desc}</p>
            {s.stat !== null && <p className="text-xs text-surface-400">{s.stat} {s.statLabel}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CRM;
