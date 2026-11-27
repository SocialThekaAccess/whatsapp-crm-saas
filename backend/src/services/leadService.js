const Lead = require('../models/Lead');
const Contact = require('../models/Contact');
const automationService = require('./automationService');

const leadService = {
  createFromContact: async (workspaceId, contactId, extraData = {}) => {
    const contact = await Contact.findById(contactId);
    if (!contact) throw new Error('Contact not found');

    const lead = await Lead.create({
      workspace: workspaceId,
      contact: contactId,
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
      source: 'WhatsApp',
      ...extraData,
    });

    await automationService.onLeadCreated(lead);
    return lead;
  },

  updateStatus: async (leadId, newStatus) => {
    const lead = await Lead.findById(leadId);
    if (!lead) throw new Error('Lead not found');
    const previous = lead.status;
    lead.status = newStatus;
    if (newStatus === 'won' || newStatus === 'lost') lead.closedAt = new Date();
    await lead.save();
    await automationService.onLeadStatusChanged(lead, previous);
    return lead;
  },

  getPipelineSummary: async (workspaceId) => {
    const statuses = ['new', 'contacted', 'qualified', 'won', 'lost'];
    const summary = {};
    for (const status of statuses) {
      const result = await Lead.aggregate([
        { $match: { workspace: workspaceId, status } },
        { $group: { _id: null, count: { $sum: 1 }, totalValue: { $sum: '$value' } } },
      ]);
      summary[status] = result[0] || { count: 0, totalValue: 0 };
    }
    return summary;
  },
};

module.exports = leadService;
