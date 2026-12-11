const Flow = require('../models/Flow');
const Message = require('../models/Message');
const Workspace = require('../models/Workspace');
const whatsappService = require('./whatsappService');
const aiService = require('./aiService');

const chatbotService = {
  /**
   * Process incoming message — first try flow match, then AI fallback
   */
  processIncoming: async (workspaceId, contact, messageBody, conversationId) => {
    try {
      // Step 1: Try to match an active flow
      const flows = await Flow.find({ workspace: workspaceId, status: 'active' });
      let flowMatched = false;

      for (const flow of flows) {
        const triggered = chatbotService.matchTrigger(flow.trigger, messageBody, contact);
        if (triggered) {
          await chatbotService.executeFlow(flow, workspaceId, contact);
          flowMatched = true;
          break;
        }
      }

      // Step 2: If no flow matched, use AI
      if (!flowMatched && process.env.GROQ_API_KEY) {
        await chatbotService.generateAIReply(workspaceId, contact, messageBody, conversationId);
      }
    } catch (err) {
      console.error('[Chatbot] processIncoming error:', err.message);
    }
  },

  matchTrigger: (trigger, messageBody, contact) => {
    if (!trigger) return false;
    if (trigger === 'New Contact') return !contact.hasInteracted;
    if (trigger === 'Any Message') return true;
    if (trigger.toLowerCase().startsWith('keyword:')) {
      const keyword = trigger.replace(/keyword:/i, '').trim().toLowerCase();
      return messageBody.toLowerCase().includes(keyword);
    }
    return false;
  },

  executeFlow: async (flow, workspaceId, contact) => {
    for (const step of flow.steps) {
      if (step.type === 'Send Message' && step.content) {
        await whatsappService.sendMessage(workspaceId, contact.phone, step.content);
      }
      if (step.type === 'Set Tag' && step.content) {
        const Contact = require('../models/Contact');
        await Contact.findByIdAndUpdate(contact._id, { $addToSet: { tags: step.content } });
      }
      if (step.type === 'End') break;
      await new Promise(r => setTimeout(r, 500));
    }
  },

  generateAIReply: async (workspaceId, contact, messageBody, conversationId) => {
    try {
      // Get workspace business name for context
      const workspace = await Workspace.findById(workspaceId).select('name');
      const businessContext = workspace?.name || 'our business';

      // Get recent conversation history for context
      let history = [];
      if (conversationId) {
        const recentMessages = await Message.find({ conversation: conversationId })
          .sort({ timestamp: -1 })
          .limit(6)
          .select('direction body');

        history = recentMessages.reverse().map(m => ({
          role: m.direction === 'incoming' ? 'user' : 'assistant',
          content: m.body,
        }));
      }

      // Generate AI reply
      const aiReply = await aiService.generateReply(messageBody, businessContext, history);

      if (aiReply) {
        await whatsappService.sendMessage(workspaceId, contact.phone, aiReply);
        console.log(`[AI] Replied to ${contact.phone}: ${aiReply.substring(0, 50)}...`);
      }
    } catch (err) {
      console.error('[AI Reply] Error:', err.message);
    }
  },
};

module.exports = chatbotService;
