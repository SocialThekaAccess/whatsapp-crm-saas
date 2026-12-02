import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { CircleDot, MessageSquare, Zap, BarChart3 } from 'lucide-react';

const features = [
  { icon: MessageSquare, text: 'Live WhatsApp messaging' },
  { icon: Zap, text: 'Automated chatbot flows' },
  { icon: BarChart3, text: 'Real-time analytics' },
];

const AuthLayout = () => (
  <div className="min-h-screen flex">
    {/* Left branding panel — hidden on mobile */}
    <div className="hidden lg:flex w-[480px] shrink-0 bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 flex-col justify-between p-12 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/5" />
      <div className="absolute -bottom-32 -left-16 w-80 h-80 rounded-full bg-white/5" />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
          <CircleDot className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-xl leading-tight">AutoCRM</p>
          <p className="text-white/60 text-xs">WhatsApp Automation Platform</p>
        </div>
      </div>
      <div className="space-y-6">
        <div>
          <h2 className="text-4xl font-bold text-white leading-tight">
            Automate your<br />WhatsApp business
          </h2>
          <p className="mt-3 text-white/70 text-base leading-relaxed">
            Connect with customers, generate leads, and grow — all from one powerful platform.
          </p>
        </div>
        <ul className="space-y-3">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-white/80 text-sm">
              <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-white" />
              </div>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-white/40 text-xs">© {new Date().getFullYear()} AutoCRM. All rights reserved.</p>
    </div>

    {/* Right — form */}
    <div className="flex-1 flex items-center justify-center p-4 sm:p-6 bg-gradient-radial-purple min-h-screen">
      <div className="w-full max-w-md">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center justify-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-xl bg-gradient-brand flex items-center justify-center">
            <CircleDot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-surface-900 text-xl">AutoCRM</span>
        </div>

        <div className="card shadow-modal p-6 sm:p-8 animate-slide-up">
          <Outlet />
        </div>

        <p className="text-center text-xs text-surface-400 mt-4">
          By continuing, you agree to our{' '}
          <Link to="/terms" className="underline">Terms</Link> and{' '}
          <Link to="/privacy" className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  </div>
);

export default AuthLayout;
