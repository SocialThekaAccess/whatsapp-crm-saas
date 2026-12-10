import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { CircleDot, MessageSquare, Zap, BarChart3, Shield } from 'lucide-react';

const features = [
  { icon: MessageSquare, text: 'Live WhatsApp messaging' },
  { icon: Zap, text: 'Automated chatbot flows' },
  { icon: BarChart3, text: 'Real-time analytics' },
  { icon: Shield, text: 'Secure multi-tenant platform' },
];

const AuthLayout = () => (
  <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #1a0a02 0%, #3B1A07 40%, #6B3410 70%, #8B4513 100%)' }}>

    {/* ── Left Branding Panel ───────────────────── */}
    <div className="hidden lg:flex w-[480px] shrink-0 flex-col justify-between p-12 relative overflow-hidden">

      {/* 3D Glassy decorative orbs */}
      <div className="absolute top-[-80px] right-[-80px] w-72 h-72 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.15) 0%, rgba(255,215,0,0) 70%)', filter: 'blur(2px)' }} />
      <div className="absolute bottom-[-100px] left-[-60px] w-80 h-80 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.1) 0%, transparent 70%)' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, #FFD700 0%, transparent 70%)' }} />

      {/* Logo */}
      <div className="flex items-center gap-3 relative z-10">
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg"
          style={{ background: 'linear-gradient(135deg, rgba(255,215,0,0.3) 0%, rgba(255,215,0,0.1) 100%)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,215,0,0.3)' }}>
          <CircleDot className="w-6 h-6 text-yellow-300" />
        </div>
        <div>
          <p className="font-bold text-white text-xl leading-tight">AutoCRM</p>
          <p className="text-yellow-300/60 text-xs">WhatsApp Automation Platform</p>
        </div>
      </div>

      {/* Hero text */}
      <div className="space-y-8 relative z-10">
        {/* 3D Glass card */}
        <div className="rounded-3xl p-6"
          style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)' }}>
          <h2 className="text-3xl font-extrabold text-white leading-tight mb-3">
            Automate your<br />
            <span className="text-yellow-300">WhatsApp business</span>
          </h2>
          <p className="text-white/60 text-sm leading-relaxed">
            Connect with customers, generate leads, and grow your business — all from one powerful platform.
          </p>
        </div>

        {/* Feature list with glass pills */}
        <ul className="space-y-3">
          {features.map(({ icon: Icon, text }) => (
            <li key={text}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(10px)' }}>
              <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(255,215,0,0.15)', border: '1px solid rgba(255,215,0,0.2)' }}>
                <Icon className="w-3.5 h-3.5 text-yellow-300" />
              </div>
              <span className="text-white/80 text-sm font-medium">{text}</span>
            </li>
          ))}
        </ul>

        {/* Stats glass row */}
        <div className="grid grid-cols-3 gap-3">
          {[{ n: '500+', l: 'Businesses' }, { n: '10M+', l: 'Messages' }, { n: '98%', l: 'Delivery' }].map(s => (
            <div key={s.l} className="text-center py-3 rounded-xl"
              style={{ background: 'rgba(255,215,0,0.08)', border: '1px solid rgba(255,215,0,0.15)' }}>
              <p className="text-yellow-300 font-extrabold text-lg">{s.n}</p>
              <p className="text-white/40 text-xs">{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-white/20 text-xs relative z-10">© {new Date().getFullYear()} AutoCRM. All rights reserved.</p>
    </div>

    {/* ── Right Form Panel ─────────────────────── */}
    <div className="flex-1 flex items-center justify-center p-6"
      style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(5px)' }}>
      <div className="w-full max-w-md">

        {/* Mobile logo */}
        <div className="lg:hidden flex items-center justify-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(255,215,0,0.2)', border: '1px solid rgba(255,215,0,0.3)' }}>
            <CircleDot className="w-5 h-5 text-yellow-300" />
          </div>
          <span className="font-bold text-white text-xl">AutoCRM</span>
        </div>

        {/* 3D Glass form card */}
        <div className="rounded-3xl p-8 animate-slide-up"
          style={{
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(30px)',
            boxShadow: '0 40px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.2), inset 0 1px 0 rgba(255,255,255,0.9)',
            border: '1px solid rgba(255,255,255,0.3)',
          }}>
          <Outlet />
        </div>

        <p className="text-center text-xs text-white/30 mt-5">
          By continuing, you agree to our{' '}
          <Link to="/terms" className="underline text-white/50 hover:text-white/80">Terms</Link> and{' '}
          <Link to="/privacy" className="underline text-white/50 hover:text-white/80">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  </div>
);

export default AuthLayout;
