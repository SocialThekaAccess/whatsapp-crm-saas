const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const Contact = require('../models/Contact');
const whatsappService = require('../services/whatsappService');
const { success, error } = require('../utils/responseHandler');
const { getIO } = require('../config/socket');

exports.getConversations = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = { workspace: req.workspaceId };
    if (status) filter.status = status;
    const conversations = await Conversation.find(filter)
      .sort({ lastMessageAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('contact', 'name phone avatar')
      .populate('assignedTo', 'name');
    const total = await Conversation.countDocuments(filter);
    return success(res, { conversations, total, page: Number(page) });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;
    const messages = await Message.find({ conversation: conversationId })
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('sender', 'name');
    // Mark as read
    await Conversation.findByIdAndUpdate(conversationId, { unreadCount: 0 });
    return success(res, { messages: messages.reverse(), page: Number(page) });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { body, type = 'text' } = req.body;
    const conversation = await Conversation.findById(conversationId).populate('contact');
    if (!conversation) return error(res, 'Conversation not found', 404);

    const waRes = await whatsappService.sendMessage(req.workspaceId, conversation.contact.phone, body);
    const message = await Message.create({
      workspace: req.workspaceId,
      conversation: conversationId,
      contact: conversation.contact._id,
      sender: req.user._id,
      direction: 'outgoing',
      type,
      body,
      waMessageId: waRes?.messages?.[0]?.id || '',
    });

    await Conversation.findByIdAndUpdate(conversationId, { lastMessage: body, lastMessageAt: new Date() });
    getIO().to(`conversation:${conversationId}`).emit('message:new', message);
    return success(res, { message }, 201);
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.assignConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { agentId } = req.body;
    const conversation = await Conversation.findByIdAndUpdate(conversationId, { assignedTo: agentId }, { new: true });
    return success(res, { conversation });
  } catch (err) {
    return error(res, err.message, 500);
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { status } = req.body;
    const conversation = await Conversation.findByIdAndUpdate(conversationId, { status }, { new: true });
    return success(res, { conversation });
  } catch (err) {
    return error(res, err.message, 500);
  }
};
