const Flow = require('../models/Flow');
const whatsappService = require('./whatsappService');

const chatbotService = {
  /**
   * Process an incoming message against active flows for the workspace.
   */
  processIncoming: async (workspaceId, contact, messageBody) => {
    const flows = await Flow.find({ workspace: workspaceId, status: 'active' });

    for (const flow of flows) {
      const triggered = chatbotService.matchTrigger(flow.trigger, messageBody, contact);
      if (triggered) {
        await chatbotService.executeFlow(flow, workspaceId, contact);
        break;
      }
    }
  },

  matchTrigger: (trigger, messageBody, contact) => {
    if (trigger === 'New Contact') return !contact.hasInteracted;
    if (trigger.startsWith('Keyword: ')) {
      const keyword = trigger.replace('Keyword: ', '').toLowerCase();
      return messageBody.toLowerCase().includes(keyword);
    }
    return false;
  },

  executeFlow: async (flow, workspaceId, contact) => {
    for (const step of flow.steps) {
      if (step.type === 'Send Message' && step.content) {
        await whatsappService.sendMessage(workspaceId, contact.phone, step.content);
      }
      if (step.type === 'Set Tag') {
        // TODO: contactService.addTag(contact._id, step.content)
      }
      if (step.type === 'End') break;
      // Add small delay between steps
      await new Promise((r) => setTimeout(r, 500));
    }
  },
};

module.exports = chatbotService;
