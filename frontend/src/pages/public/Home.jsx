import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b">
        <span className="font-bold text-green-600 text-xl">WA CRM</span>
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <Link to="/features" className="hover:text-green-600">Features</Link>
          <Link to="/pricing" className="hover:text-green-600">Pricing</Link>
          <Link to="/about" className="hover:text-green-600">About</Link>
          <Link to="/contact" className="hover:text-green-600">Contact</Link>
          <Link to="/login" className="border border-green-600 text-green-600 px-4 py-1.5 rounded hover:bg-green-50">Login</Link>
          <Link to="/register" className="bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center py-24 px-8 bg-gradient-to-b from-green-50 to-white">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-5 leading-tight">
          Supercharge Your Business<br />with WhatsApp CRM
        </h1>
        <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
          Manage leads, automate campaigns, and chat with customers — all from one powerful platform.
        </p>
        <div className="flex gap-4 justify-center">
          <Link to="/register" className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
            Start Free Trial
          </Link>
          <Link to="/features" className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            See Features
          </Link>
        </div>
      </section>

      {/* Feature highlights */}
      <section className="py-16 px-8 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: '💬', title: 'Live Chat', desc: 'Reply to WhatsApp messages in real-time from a unified inbox.' },
          { icon: '📢', title: 'Campaigns', desc: 'Send bulk WhatsApp messages to segmented contact lists.' },
          { icon: '🎯', title: 'CRM & Leads', desc: 'Track leads through a visual pipeline and close deals faster.' },
        ].map((f) => (
          <div key={f.title} className="bg-gray-50 rounded-xl p-6 text-center">
            <div className="text-4xl mb-3">{f.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
            <p className="text-sm text-gray-500">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} WA CRM. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
