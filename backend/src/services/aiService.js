const Groq = require('groq-sdk');

let groqClient = null;

const getGroq = () => {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error('GROQ_API_KEY not set');
    groqClient = new Groq({ apiKey });
  }
  return groqClient;
};

const aiService = {
  /**
   * Generate AI reply for incoming WhatsApp message
   * @param {string} userMessage - Customer's message
   * @param {string} businessContext - Business name/description for context
   * @param {Array} history - Previous messages [{role, content}]
   */
  generateReply: async (userMessage, businessContext = '', history = []) => {
    try {
      const groq = getGroq();

      const systemPrompt = `You are a helpful WhatsApp customer support assistant for ${businessContext || 'this business'}.

Your job:
- Answer customer queries professionally and helpfully
- Keep replies SHORT and conversational (WhatsApp style)
- Use simple language
- If you don't know something specific about the business, say "Let me connect you with our team"
- Never make up information
- Reply in the same language the customer uses (Hindi/English/Hinglish)
- Keep replies under 3-4 sentences max

Business context: ${businessContext}`;

      const messages = [
        { role: 'system', content: systemPrompt },
        ...history.slice(-6), // last 6 messages for context
        { role: 'user', content: userMessage },
      ];

      const completion = await groq.chat.completions.create({
        model: 'llama3-8b-8192',
        messages,
        max_tokens: 300,
        temperature: 0.7,
      });

      return completion.choices[0]?.message?.content?.trim() || null;
    } catch (err) {
      console.error('[AI Service] Groq error:', err.message);
      return null;
    }
  },
};

module.exports = aiService;
