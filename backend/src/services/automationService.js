const Lead = require('../models/Lead');
const Task = require('../models/Task');
const notificationService = require('./notificationService');

const automationService = {
  /**
   * Run post-lead-creation automations.
   */
  onLeadCreated: async (lead) => {
    // Auto-create a follow-up task
    await Task.create({
      workspace: lead.workspace,
      title: `Follow up with ${lead.name}`,
      dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
      priority: 'high',
      lead: lead._id,
      assignedTo: lead.assignedTo || null,
      createdBy: lead.createdBy || null,
    });
  },

  /**
   * Run automations when a lead status changes.
   */
  onLeadStatusChanged: async (lead, previousStatus) => {
    if (lead.status === 'won') {
      await notificationService.sendInApp(lead.workspace, `🎉 Lead "${lead.name}" marked as Won!`);
    }
    if (lead.status === 'lost') {
      await notificationService.sendInApp(lead.workspace, `Lead "${lead.name}" marked as Lost.`);
    }
  },

  /**
   * Send follow-up reminders for overdue tasks.
   */
  processOverdueTasks: async () => {
    const overdue = await Task.find({ status: 'pending', dueDate: { $lt: new Date() } }).populate('workspace assignedTo');
    for (const task of overdue) {
      await notificationService.sendInApp(task.workspace._id, `⚠️ Task overdue: ${task.title}`);
    }
  },
};

module.exports = automationService;
