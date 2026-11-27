import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import AdminLayout from '../layouts/AdminLayout';

// Guards
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

// Public pages
import Home from '../pages/public/Home';
import Features from '../pages/public/Features';
import Pricing from '../pages/public/Pricing';
import About from '../pages/public/About';
import Contact from '../pages/public/Contact';

// Auth pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';

// App pages
import Dashboard from '../pages/dashboard/Dashboard';
import Messaging from '../pages/messaging/Messaging';
import LiveChat from '../pages/live-chat/LiveChat';
import WhatsAppGroups from '../pages/groups/WhatsAppGroups';
import Campaigns from '../pages/campaigns/Campaigns';
import CreateCampaign from '../pages/campaigns/CreateCampaign';
import CampaignDetails from '../pages/campaigns/CampaignDetails';
import Contacts from '../pages/contacts/Contacts';
import ContactDetails from '../pages/contacts/ContactDetails';
import CRM from '../pages/crm/CRM';
import Leads from '../pages/crm/Leads';
import LeadDetails from '../pages/crm/LeadDetails';
import Pipeline from '../pages/crm/Pipeline';
import Tasks from '../pages/crm/Tasks';
import FlowList from '../pages/flows/FlowList';
import FlowBuilder from '../pages/flows/FlowBuilder';
import FlowDetails from '../pages/flows/FlowDetails';
import Reports from '../pages/reports/Reports';
import Plans from '../pages/subscription/Plans';
import Checkout from '../pages/subscription/Checkout';
import Billing from '../pages/subscription/Billing';
import MySubscription from '../pages/subscription/MySubscription';
import Profile from '../pages/settings/Profile';
import TeamSettings from '../pages/settings/TeamSettings';
import WhatsAppSettings from '../pages/settings/WhatsAppSettings';
import AccountSettings from '../pages/settings/AccountSettings';

// Admin pages
import AdminDashboard from '../admin/pages/AdminDashboard';
import UsersManagement from '../admin/pages/UsersManagement';
import PlansManagement from '../admin/pages/PlansManagement';
import Subscriptions from '../admin/pages/Subscriptions';
import Payments from '../admin/pages/Payments';
import Revenue from '../admin/pages/Revenue';
import Support from '../admin/pages/Support';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/features" element={<Features />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />

      {/* Auth */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>

      {/* Protected app routes */}
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/messaging" element={<Messaging />} />
        <Route path="/live-chat" element={<LiveChat />} />
        <Route path="/groups" element={<WhatsAppGroups />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/campaigns/create" element={<CreateCampaign />} />
        <Route path="/campaigns/:id" element={<CampaignDetails />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/contacts/:id" element={<ContactDetails />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/crm/leads" element={<Leads />} />
        <Route path="/crm/leads/:id" element={<LeadDetails />} />
        <Route path="/crm/pipeline" element={<Pipeline />} />
        <Route path="/crm/tasks" element={<Tasks />} />
        <Route path="/flows" element={<FlowList />} />
        <Route path="/flows/builder" element={<FlowBuilder />} />
        <Route path="/flows/:id" element={<FlowDetails />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/subscription/plans" element={<Plans />} />
        <Route path="/subscription/checkout" element={<Checkout />} />
        <Route path="/subscription/billing" element={<Billing />} />
        <Route path="/subscription" element={<MySubscription />} />
        <Route path="/settings/profile" element={<Profile />} />
        <Route path="/settings/team" element={<TeamSettings />} />
        <Route path="/settings/whatsapp" element={<WhatsAppSettings />} />
        <Route path="/settings/account" element={<AccountSettings />} />
      </Route>

      {/* Admin routes */}
      <Route element={<AdminRoute><AdminLayout /></AdminRoute>}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UsersManagement />} />
        <Route path="/admin/plans" element={<PlansManagement />} />
        <Route path="/admin/subscriptions" element={<Subscriptions />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/revenue" element={<Revenue />} />
        <Route path="/admin/support" element={<Support />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
