const Workspace = require('../../models/Workspace');
const Contact = require('../../models/Contact');
const Conversation = require('../../models/Conversation');
const Message = require('../../models/Message');
const chatbotService = require('../../services/chatbotService');
const { getIO } = require('../../config/socket');

exports.verify = (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.WA_WEBHOOK_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
};

exports.receive = async (req, res) => {
  // Acknowledge immediately — WhatsApp requires a fast 200 response
  res.sendStatus(200);

  try {
    const body = req.body;
    if (body.object !== 'whatsapp_business_account') return;

    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        const value = change.value;
        if (!value?.messages) continue;

        const phoneNumberId = value.metadata?.phone_number_id;
        const workspace = await Workspace.findOne({ 'whatsapp.phoneNumberId': phoneNumberId });
        if (!workspace) continue;

        for (const msg of value.messages) {
          await processIncomingMessage(workspace, msg);
        }
      }
    }
  } catch (err) {
    console.error('Webhook processing error:', err.message);
  }
};

async function processIncomingMessage(workspace, msg) {
  const phone = msg.from;
  const body = msg.text?.body || '';

  // Upsert contact
  let contact = await Contact.findOneAndUpdate(
    { workspace: workspace._id, phone },
    { $setOnInsert: { name: phone, phone, workspace: workspace._id } },
    { upsert: true, new: true }
  );

  // Upsert conversation
  let conversation = await Conversation.findOneAndUpdate(
    { workspace: workspace._id, contact: contact._id },
    { lastMessage: body, lastMessageAt: new Date(), $inc: { unreadCount: 1 } },
    { upsert: true, new: true }
  );

  // Save message
  const message = await Message.create({
    workspace: workspace._id,
    conversation: conversation._id,
    contact: contact._id,
    direction: 'incoming',
    type: msg.type || 'text',
    body,
    waMessageId: msg.id,
    timestamp: new Date(parseInt(msg.timestamp, 10) * 1000),
  });

  // Emit to connected agents via socket
  try {
    const io = getIO();
    io.to(`workspace:${workspace._id}`).emit('message:new', { message, conversation, contact });
  } catch { /* socket may not be ready */ }

  // Run chatbot/flow logic
  await chatbotService.processIncoming(workspace._id, contact, body, conversation._id);
}
