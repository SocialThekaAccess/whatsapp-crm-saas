import React from 'react';
import { Link } from 'react-router-dom';
import { CircleDot, Target, Users, MessageSquare, TrendingUp } from 'lucide-react';

const STATS = [
  { label: 'Founded', value: '2024' },
  { label: 'Businesses Served', value: '500+' },
  { label: 'Messages Sent', value: '10M+' },
  { label: 'Team Size', value: '20+' },
];

const VALUES = [
  { icon: Target, title: 'Customer First', desc: 'Everything we build is designed to help businesses grow and serve customers better.' },
  { icon: MessageSquare, title: 'Simple & Powerful', desc: 'Enterprise-grade features with consumer-grade simplicity.' },
  { icon: TrendingUp, title: 'Always Improving', desc: 'We ship updates weekly based on customer feedback.' },
];

const About = () => {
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
      <section className="bg-brand-800 py-20 px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block bg-yellow-400 text-brand-900 text-xs font-semibold px-3 py-1 rounded-full mb-4">About Us</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-4">We're Building the Future of WhatsApp Business</h1>
          <p className="text-brand-200 text-lg leading-relaxed">
            AutoCRM was built to help small and medium businesses harness the full power of WhatsApp for sales, support, and marketing — without needing technical expertise.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-yellow-50 py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map(s => (
            <div key={s.label} className="text-center bg-white border border-yellow-200 rounded-2xl py-6 px-4">
              <p className="text-3xl font-extrabold text-brand-700">{s.value}</p>
              <p className="text-stone-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-brand-100 text-brand-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">Our Mission</span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-stone-900 mb-5">Democratizing WhatsApp Business Tools</h2>
          <p className="text-stone-500 text-lg leading-relaxed">
            To make enterprise-grade WhatsApp automation accessible and affordable for every business — from solo entrepreneurs to growing teams.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUES.map(v => (
            <div key={v.title} className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-lg transition-shadow text-center">
              <div className="w-12 h-12 rounded-2xl bg-yellow-50 border border-yellow-200 flex items-center justify-center mx-auto mb-4">
                <v.icon className="w-6 h-6 text-brand-700" />
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{v.title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow-50 border-t border-yellow-200 py-14 px-4 sm:px-6 text-center">
        <h2 className="text-2xl font-extrabold text-stone-900 mb-3">Ready to transform your business?</h2>
        <p className="text-stone-500 mb-6">Start your free 14-day trial today.</p>
        <Link to="/register" className="inline-block bg-brand-700 hover:bg-brand-800 text-white font-semibold px-8 py-3 rounded-xl transition-colors">
          Get Started Free →
        </Link>
      </section>
    </div>
  );
};

export default About;
