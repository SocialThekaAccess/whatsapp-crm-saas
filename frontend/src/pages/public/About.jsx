import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About Us</h1>
        <p className="text-gray-500 text-lg mb-8">
          We built WA CRM to help small and medium businesses harness the power of WhatsApp for sales, support, and marketing — without needing technical expertise.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {[
            { label: 'Founded', value: '2024' },
            { label: 'Businesses Served', value: '500+' },
            { label: 'Messages Sent', value: '10M+' },
            { label: 'Team Size', value: '20+' },
          ].map((s) => (
            <div key={s.label} className="bg-green-50 rounded-xl p-6 text-center">
              <p className="text-3xl font-extrabold text-green-600">{s.value}</p>
              <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Our Mission</h2>
        <p className="text-gray-500 leading-relaxed">
          To democratize business communication by making enterprise-grade WhatsApp tools accessible and affordable for every business.
        </p>
      </div>
    </div>
  );
};

export default About;
