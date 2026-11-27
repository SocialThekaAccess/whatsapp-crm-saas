import React, { useState } from 'react';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const defaultPlan = { name: '', price: '', users: '', messages: '', features: '' };

const PlansManagement = () => {
  const [plans, setPlans] = useState([
    { _id: '1', name: 'Starter', price: 999, users: 1, messages: 1000, active: true },
    { _id: '2', name: 'Growth', price: 2999, users: 5, messages: 10000, active: true },
    { _id: '3', name: 'Enterprise', price: 9999, users: 0, messages: 0, active: true },
  ]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(defaultPlan);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSave = () => {
    setPlans((p) => [...p, { _id: Date.now().toString(), ...form, price: Number(form.price), users: Number(form.users), messages: Number(form.messages), active: true }]);
    setShowModal(false);
    setForm(defaultPlan);
    // TODO: adminService.createPlan(form)
  };

  const toggleActive = (id) => setPlans((p) => p.map((pl) => pl._id === id ? { ...pl, active: !pl.active } : pl));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-800">Plans Management</h2>
        <Button onClick={() => setShowModal(true)}>+ New Plan</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div key={plan._id} className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-800">{plan.name}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full ${plan.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                {plan.active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">₹{plan.price}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
            <p className="text-xs text-gray-500">{plan.users ? `${plan.users} users` : 'Unlimited users'}</p>
            <p className="text-xs text-gray-500">{plan.messages ? `${plan.messages.toLocaleString()} msgs/mo` : 'Unlimited messages'}</p>
            <div className="flex gap-2 mt-2">
              <button onClick={() => toggleActive(plan._id)} className="text-xs text-gray-500 border border-gray-200 px-3 py-1 rounded hover:bg-gray-50">
                {plan.active ? 'Deactivate' : 'Activate'}
              </button>
              <button className="text-xs text-blue-500 border border-blue-200 px-3 py-1 rounded hover:bg-blue-50">Edit</button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create New Plan">
        <div className="flex flex-col gap-4">
          <Input label="Plan Name" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Pro" />
          <Input label="Price (₹/month)" name="price" type="number" value={form.price} onChange={handleChange} placeholder="1999" />
          <Input label="Max Users (0 = unlimited)" name="users" type="number" value={form.users} onChange={handleChange} placeholder="10" />
          <Input label="Max Messages/month (0 = unlimited)" name="messages" type="number" value={form.messages} onChange={handleChange} placeholder="5000" />
          <div className="flex gap-2 justify-end">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={handleSave}>Create Plan</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default PlansManagement;
