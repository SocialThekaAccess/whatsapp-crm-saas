import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CircleDot, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const PublicNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-stone-200 shadow-sm">
      <div className="w-full px-4 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo — far left */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-brand-700 flex items-center justify-center shadow">
            <CircleDot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-brand-900 text-xl">AutoCRM</span>
        </Link>

        {/* Desktop nav links — center */}
        <div className="hidden md:flex items-center gap-7 text-sm text-stone-600">
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to}
              className={`font-medium transition-colors hover:text-brand-700 ${location.pathname === l.to ? 'text-brand-700' : ''}`}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA — far right */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <Link to="/login" className="text-sm font-semibold text-stone-700 hover:text-brand-700 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors">Login</Link>
          <Link to="/register" className="bg-brand-700 hover:bg-brand-800 text-white font-semibold px-5 py-2 rounded-xl text-sm transition-colors shadow-sm">
            Get Started Free →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(o => !o)} className="md:hidden p-2 rounded-lg hover:bg-stone-100">
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-stone-100 bg-white px-4 py-4 space-y-1 shadow-lg">
          {NAV_LINKS.map(l => (
            <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
              className={`block py-2.5 px-3 rounded-lg text-sm font-medium hover:bg-brand-50 hover:text-brand-700 ${location.pathname === l.to ? 'text-brand-700 bg-brand-50' : 'text-stone-700'}`}>
              {l.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
            <Link to="/login" onClick={() => setMenuOpen(false)} className="border border-brand-700 text-brand-700 font-semibold py-2.5 rounded-xl text-sm text-center hover:bg-brand-50">Login</Link>
            <Link to="/register" onClick={() => setMenuOpen(false)} className="bg-brand-700 text-white font-semibold py-2.5 rounded-xl text-sm text-center hover:bg-brand-800">Get Started Free</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
