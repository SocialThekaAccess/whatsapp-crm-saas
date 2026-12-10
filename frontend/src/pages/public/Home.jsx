import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, CircleDot, MessageSquare, Megaphone, Target, Zap, BarChart3, Shield, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const FEATURES = [
  { icon: MessageSquare, title: 'Live Chat', desc: 'Reply to WhatsApp messages in real-time from a unified shared inbox with your team.' },
  { icon: Megaphone, title: 'Campaigns', desc: 'Send bulk WhatsApp messages to segmented contact lists with delivery analytics.' },
  { icon: Target, title: 'CRM & Leads', desc: 'Track leads through a visual Kanban pipeline and close deals faster.' },
  { icon: Zap, title: 'Automation', desc: 'Build chatbot flows with our drag-and-drop builder. No coding required.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Track message delivery, read rates, campaign performance and team activity.' },
  { icon: Shield, title: 'Multi-tenant', desc: 'Each business gets its own isolated workspace, data, and WhatsApp account.' },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand-700 flex items-center justify-center">
              <CircleDot className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-brand-900 text-lg">AutoCRM</span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm text-stone-600">
            {NAV_LINKS.map(l => <Link key={l.to} to={l.to} className="hover:text-brand-700 transition-colors font-medium">{l.label}</Link>)}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-stone-700 hover:text-brand-700 transition-colors">Login</Link>
            <Link to="/register" className="bg-brand-700 hover:bg-brand-800 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors">Get Started Free</Link>
          </div>

          <button onClick={() => setMenuOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-stone-100">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-stone-100 bg-white px-4 py-4 space-y-1">
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-stone-700 hover:bg-brand-50 hover:text-brand-700">
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="border border-brand-700 text-brand-700 font-medium py-2 rounded-lg text-sm text-center hover:bg-brand-50">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-brand-700 text-white font-semibold py-2 rounded-lg text-sm text-center hover:bg-brand-800">Get Started Free</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="bg-white py-16 md:py-24 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-brand-100 text-brand-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
            🚀 WhatsApp Business Automation Platform
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight mb-5">
            Supercharge Your Business<br className="hidden sm:block" />
            with <span className="text-brand-700">WhatsApp CRM</span>
          </h1>
          <p className="text-base md:text-lg text-stone-500 mb-8 max-w-xl mx-auto leading-relaxed">
            Manage leads, automate campaigns, and chat with customers — all from one powerful platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-semibold px-6 py-3 rounded-xl text-base transition-colors">
              Start Free Trial <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/features" className="inline-flex items-center justify-center border border-stone-300 text-stone-700 font-medium px-6 py-3 rounded-xl text-base hover:bg-stone-50 transition-colors">
              See All Features
            </Link>
          </div>
          <p className="text-xs text-stone-400 mt-4">No credit card required · 14-day free trial</p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-3">Everything you need to grow</h2>
          <p className="text-stone-500 max-w-xl mx-auto">One platform that handles your entire WhatsApp business workflow.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.title} className="bg-white border border-stone-200 rounded-xl p-5 hover:shadow-lg hover:border-brand-200 transition-all">
              <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center mb-4">
                <f.icon className="w-5 h-5 text-brand-700" />
              </div>
              <h3 className="font-semibold text-stone-900 mb-2">{f.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-brand-800 py-14 px-4 sm:px-6 text-center mx-4 sm:mx-6 rounded-2xl mb-16 max-w-5xl md:mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to get started?</h2>
        <p className="text-brand-200 mb-6 text-sm md:text-base">Join thousands of businesses using AutoCRM to automate their WhatsApp.</p>
        <Link to="/register" className="inline-flex items-center gap-2 bg-white text-brand-800 font-semibold px-6 py-3 rounded-xl hover:bg-brand-50 transition-colors text-sm md:text-base">
          Create Free Account <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-8 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-700 flex items-center justify-center">
              <CircleDot className="w-3 h-3 text-white" />
            </div>
            <span className="font-medium text-stone-600">AutoCRM</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {NAV_LINKS.map(l => <Link key={l.to} to={l.to} className="hover:text-brand-700">{l.label}</Link>)}
            <Link to="/login" className="hover:text-brand-700">Login</Link>
          </div>
          <p>© {new Date().getFullYear()} AutoCRM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
