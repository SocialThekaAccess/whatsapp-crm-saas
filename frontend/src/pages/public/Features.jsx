import React from 'react';

const features = [
  { icon: '💬', title: 'Live Chat', desc: 'Manage all WhatsApp conversations from a single team inbox with agent assignment and tagging.' },
  { icon: '📢', title: 'Bulk Campaigns', desc: 'Send targeted broadcast messages with scheduling, templates, and delivery analytics.' },
  { icon: '🎯', title: 'CRM & Pipeline', desc: 'Track leads across stages with a Kanban board, notes, and task reminders.' },
  { icon: '🔄', title: 'Flow Automation', desc: 'Build no-code chatbot flows to auto-reply, qualify leads, and route conversations.' },
  { icon: '👥', title: 'Team Collaboration', desc: 'Invite team members, assign roles, and collaborate on conversations.' },
  { icon: '📊', title: 'Reports & Analytics', desc: 'Monitor message delivery, response times, campaign ROI, and agent performance.' },
  { icon: '📋', title: 'Contact Management', desc: 'Import, segment, and tag contacts with custom fields and conversation history.' },
  { icon: '💳', title: 'Subscription Plans', desc: 'Flexible plans for startups to enterprises with usage-based billing.' },
];

const Features = () => {
  return (
    <div className="min-h-screen bg-white py-20 px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-4">Everything You Need</h1>
        <p className="text-center text-gray-500 mb-12">A complete WhatsApp business platform built for growth.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div key={f.title} className="border border-gray-100 rounded-xl p-6 hover:shadow-md transition-shadow">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;
