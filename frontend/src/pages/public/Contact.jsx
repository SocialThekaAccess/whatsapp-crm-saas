import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire to contact API
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white py-20 px-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Contact Us</h1>
        <p className="text-gray-500 mb-8">Have a question? We'd love to hear from you.</p>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <p className="text-green-700 font-semibold text-lg">Thanks for reaching out!</p>
            <p className="text-gray-500 text-sm mt-1">We'll get back to you within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Name</label>
              <input name="name" value={form.name} onChange={handleChange} required
                className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Your name" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} required
                className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="you@example.com" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="How can we help?" />
            </div>
            <button type="submit"
              className="bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors">
              Send Message
            </button>
          </form>
        )}

        <div className="mt-10 flex flex-col gap-2 text-sm text-gray-500">
          <p>📧 support@wacrm.io</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 Bangalore, India</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
