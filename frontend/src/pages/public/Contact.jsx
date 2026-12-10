import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleDot, Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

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

      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">Contact</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 mb-3">Get In Touch</h1>
          <p className="text-stone-500">Have a question? We'd love to hear from you.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Form */}
          <div className="bg-white border border-stone-200 rounded-2xl p-6">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CircleDot className="w-7 h-7 text-brand-700" />
                </div>
                <h3 className="font-bold text-stone-900 text-lg mb-2">Message Sent!</h3>
                <p className="text-stone-500 text-sm">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-stone-700 block mb-1">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} required
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                    placeholder="Your name" />
                </div>
                <div>
                  <label className="text-sm font-medium text-stone-700 block mb-1">Email</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400"
                    placeholder="you@example.com" />
                </div>
                <div>
                  <label className="text-sm font-medium text-stone-700 block mb-1">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400 resize-none"
                    placeholder="How can we help?" />
                </div>
                <button type="submit"
                  className="bg-brand-700 hover:bg-brand-800 text-white py-3 rounded-xl font-semibold text-sm transition-colors">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-5">
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <h3 className="font-bold text-stone-900 mb-4">Contact Information</h3>
              <div className="flex flex-col gap-4">
                {[
                  { icon: Mail, label: 'Email', value: 'support@autocrm.io' },
                  { icon: Phone, label: 'Phone', value: '+91 98765 43210' },
                  { icon: MapPin, label: 'Location', value: 'Bangalore, India' },
                ].map(c => (
                  <div key={c.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand-100 flex items-center justify-center shrink-0">
                      <c.icon className="w-4 h-4 text-brand-700" />
                    </div>
                    <div>
                      <p className="text-xs text-stone-400">{c.label}</p>
                      <p className="text-sm font-medium text-stone-800">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-brand-800 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-white mb-2">Need instant help?</h3>
              <p className="text-brand-200 text-sm mb-4">Chat with us on WhatsApp for quick support.</p>
              <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-brand-900 font-semibold px-4 py-2 rounded-lg text-sm transition-colors">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
