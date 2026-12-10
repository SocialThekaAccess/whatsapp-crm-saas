import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Menu, X, CircleDot, MessageSquare, Megaphone, Target, Zap,
  BarChart3, Shield, ArrowRight, CheckCircle, Star, Users, TrendingUp, Bot
} from 'lucide-react';

const NAV_LINKS = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const FEATURES = [
  { icon: MessageSquare, title: 'Live Chat Inbox', desc: 'All WhatsApp conversations in one place. Assign to agents, track status, reply instantly.' },
  { icon: Megaphone, title: 'Bulk Campaigns', desc: 'Send personalised WhatsApp broadcasts to thousands of contacts with one click.' },
  { icon: Target, title: 'CRM & Pipeline', desc: 'Manage leads visually with a Kanban board. Track every deal from new to won.' },
  { icon: Bot, title: 'Chatbot Builder', desc: 'Build automated chatbot flows — no coding. Collect leads 24/7 automatically.' },
  { icon: BarChart3, title: 'Analytics', desc: 'Real-time reports on messages, delivery rates, campaign performance, and agent activity.' },
  { icon: Shield, title: 'Multi-workspace', desc: 'Each business gets its own isolated workspace. Perfect for agencies and teams.' },
];

const STATS = [
  { number: '10,000+', label: 'Messages Sent Daily' },
  { number: '500+', label: 'Businesses Using' },
  { number: '98%', label: 'Delivery Rate' },
  { number: '24/7', label: 'Automation Active' },
];

const TESTIMONIALS = [
  { name: 'Rahul Sharma', role: 'CEO, TechStartup', text: 'AutoCRM transformed our WhatsApp into a sales machine. Leads doubled in 2 months!', stars: 5 },
  { name: 'Priya Patel', role: 'Marketing Head', text: 'Campaign management is so easy now. We send 5000 messages in minutes.', stars: 5 },
  { name: 'Amit Singh', role: 'Business Owner', text: 'Chatbot handles 80% of inquiries automatically. My team focuses on closing deals.', stars: 5 },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Connect WhatsApp', desc: 'Link your WhatsApp Business number via Meta API in minutes.' },
  { step: '02', title: 'Build Your Chatbot', desc: 'Create automated flows to greet, qualify, and capture leads 24/7.' },
  { step: '03', title: 'Manage & Grow', desc: 'Track all conversations, leads, and campaigns from one dashboard.' },
];

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Navbar ───────────────────────────── */}
      <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-brand-700 flex items-center justify-center shadow">
              <CircleDot className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-brand-900 text-xl">AutoCRM</span>
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm text-stone-600">
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} className="hover:text-brand-700 transition-colors font-medium">{l.label}</Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold text-stone-700 hover:text-brand-700 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors">Login</Link>
            <Link to="/register" className="bg-brand-700 hover:bg-brand-800 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-colors shadow-sm">
              Get Started Free →
            </Link>
          </div>

          <button onClick={() => setMenuOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-stone-100">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-stone-100 bg-white px-4 py-4 space-y-1 shadow-lg">
            {NAV_LINKS.map(l => (
              <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-stone-700 hover:bg-yellow-50 hover:text-brand-700">
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMenuOpen(false)} className="border border-brand-700 text-brand-700 font-semibold py-2.5 rounded-xl text-sm text-center">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-brand-700 text-white font-semibold py-2.5 rounded-xl text-sm text-center">Get Started Free</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ── Hero ─────────────────────────────── */}
      <section className="relative bg-white overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 px-4 sm:px-6">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-50 rounded-full -translate-y-1/2 translate-x-1/2 opacity-60" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-50 rounded-full translate-y-1/2 -translate-x-1/2 opacity-40" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-yellow-100 border border-yellow-300 text-yellow-800 text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
            🚀 WhatsApp Business Automation Platform
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-stone-900 leading-tight mb-6">
            Automate Your Business<br />
            with <span className="text-brand-700 relative">
              WhatsApp CRM
            </span>
          </h1>

          <p className="text-lg md:text-xl text-stone-500 mb-10 max-w-2xl mx-auto leading-relaxed">
            Manage leads, automate campaigns, run chatbots, and chat with customers — all from one powerful platform built for Indian businesses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Link to="/register"
              className="inline-flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold px-8 py-4 rounded-2xl text-base transition-colors shadow-lg">
              Start Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/pricing"
              className="inline-flex items-center justify-center gap-2 bg-yellow-50 hover:bg-yellow-100 border border-yellow-300 text-brand-800 font-semibold px-8 py-4 rounded-2xl text-base transition-colors">
              View Pricing →
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-stone-500">
            {['No credit card required', '14-day free trial', 'Cancel anytime'].map(t => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-brand-600" />{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────── */}
      <section className="py-16 px-4 sm:px-6" style={{ background: 'linear-gradient(135deg, #1a0a02 0%, #3B1A07 50%, #6B3410 100%)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {STATS.map(s => (
            <div key={s.label}
              className="text-center py-8 px-4 rounded-2xl relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,215,0,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
              }}>
              {/* Inner glow */}
              <div className="absolute inset-0 opacity-10 rounded-2xl"
                style={{ background: 'radial-gradient(circle at 50% 0%, #FFD700, transparent 70%)' }} />
              <p className="text-3xl md:text-4xl font-extrabold text-yellow-300 relative z-10"
                style={{ textShadow: '0 0 20px rgba(255,215,0,0.5), 0 2px 4px rgba(0,0,0,0.5)' }}>
                {s.number}
              </p>
              <p className="text-white/60 text-sm mt-1 relative z-10">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">Features</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-4">Everything You Need to Grow</h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg">One platform that handles your entire WhatsApp business workflow — from lead generation to customer retention.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div key={f.title}
                className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-xl hover:border-brand-200 transition-all group">
                <div className="w-12 h-12 rounded-2xl bg-yellow-50 border border-yellow-200 flex items-center justify-center mb-5 group-hover:bg-brand-700 group-hover:border-brand-700 transition-colors">
                  <f.icon className="w-6 h-6 text-brand-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-stone-900 text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it Works ─────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-yellow-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-brand-100 text-brand-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">Get Started in 3 Simple Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map(h => (
              <div key={h.step} className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-brand-700 text-white text-2xl font-extrabold flex items-center justify-center mx-auto mb-5 shadow-lg">
                  {h.step}
                </div>
                <h3 className="font-bold text-stone-900 text-lg mb-2">{h.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────── */}
      <section className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">Loved by Businesses</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(t.stars)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-brand-700 flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900 text-sm">{t.name}</p>
                    <p className="text-stone-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────── */}
      <section className="py-20 px-4 sm:px-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0a02 0%, #3B1A07 50%, #6B3410 100%)' }}>
        {/* Glassy orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FFD700, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #FFD700, transparent 70%)' }} />

        <div className="max-w-3xl mx-auto text-center relative z-10">
          {/* Glass card */}
          <div className="rounded-3xl px-8 py-12 mb-2"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,215,0,0.2)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4"
              style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
              Ready to Automate Your WhatsApp?
            </h2>
            <p className="text-white/60 mb-8 text-lg">Join 500+ businesses already using AutoCRM.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register"
                className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 rounded-2xl text-base transition-all"
                style={{
                  background: 'linear-gradient(135deg, #FFD700 0%, #f5c400 100%)',
                  color: '#1a0a02',
                  boxShadow: '0 8px 24px rgba(255,215,0,0.4), 0 2px 4px rgba(0,0,0,0.3)',
                }}>
                Start Free Trial <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/pricing"
                className="inline-flex items-center justify-center font-semibold px-8 py-4 rounded-2xl text-base transition-all"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(10px)',
                }}>
                View Plans
              </Link>
            </div>
            <p className="text-white/30 text-xs mt-5">No credit card required · Setup in 5 minutes</p>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────── */}
      <footer className="bg-brand-900 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-brand-700 flex items-center justify-center">
              <CircleDot className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">AutoCRM</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-brand-300">
            {NAV_LINKS.map(l => <Link key={l.to} to={l.to} className="hover:text-yellow-300 transition-colors">{l.label}</Link>)}
            <Link to="/login" className="hover:text-yellow-300 transition-colors">Login</Link>
          </div>
          <p className="text-brand-400 text-xs">© {new Date().getFullYear()} AutoCRM. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
