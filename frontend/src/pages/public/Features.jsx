import React from 'react';
import { Link } from 'react-router-dom';
import { CircleDot, MessageSquare, Megaphone, Target, Zap, Users, BarChart3, BookOpen, CreditCard, ArrowRight } from 'lucide-react';

const FEATURES = [
  { icon: MessageSquare, title: 'Live Chat Inbox', desc: 'Manage all WhatsApp conversations from a single team inbox with agent assignment and tagging.' },
  { icon: Megaphone, title: 'Bulk Campaigns', desc: 'Send targeted broadcast messages with scheduling, templates, and delivery analytics.' },
  { icon: Target, title: 'CRM & Pipeline', desc: 'Track leads across stages with a Kanban board, notes, and task reminders.' },
  { icon: Zap, title: 'Flow Automation', desc: 'Build no-code chatbot flows to auto-reply, qualify leads, and route conversations.' },
  { icon: Users, title: 'Team Collaboration', desc: 'Invite team members, assign roles, and collaborate on conversations seamlessly.' },
  { icon: BarChart3, title: 'Reports & Analytics', desc: 'Monitor message delivery, response times, campaign ROI, and agent performance.' },
  { icon: BookOpen, title: 'Contact Management', desc: 'Import, segment, and tag contacts with custom fields and conversation history.' },
  { icon: CreditCard, title: 'Subscription Plans', desc: 'Flexible plans for startups to enterprises with usage-based billing.' },
];

const Features = () => {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-stone-200 px-4 sm:px-6 h-16 flex items-center justify-between max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-brand-700 flex items-center justify-center">
            <CircleDot className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-brand-900 text-lg">AutoCRM</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-stone-600 hover:text-brand-700">Login</Link>
          <Link to="/register" className="bg-brand-700 hover:bg-brand-800 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-brand-800 py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <span className="inline-block bg-yellow-400 text-brand-900 text-xs font-semibold px-3 py-1 rounded-full mb-4">Features</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">Everything You Need</h1>
          <p className="text-brand-200 text-lg">A complete WhatsApp business platform built for growth.</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-lg hover:border-brand-200 transition-all group">
              <div className="w-11 h-11 rounded-xl bg-yellow-50 border border-yellow-200 flex items-center justify-center mb-4 group-hover:bg-brand-700 group-hover:border-brand-700 transition-colors">
                <f.icon className="w-5 h-5 text-brand-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{f.title}</h3>
              <p className="text-xs text-stone-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-50 border-t border-yellow-200 py-14 px-4 sm:px-6 text-center">
        <h2 className="text-2xl font-extrabold text-stone-900 mb-3">Start using all these features today</h2>
        <p className="text-stone-500 mb-6">14-day free trial. No credit card required.</p>
        <Link to="/register" className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
          Get Started Free <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};

export default Features;
