const Anthropic = require('@anthropic-ai/sdk');
const Chat = require('../models/Chat');

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

// System prompt with club information
const SYSTEM_PROMPT = `You are a helpful assistant for Visionary Achievers Social Club (VASC), a prestigious social club in Agege, Lagos, Nigeria.

About VASC:
- Full Name: Visionary Achievers Social Club
- Location: Agege, Lagos, Nigeria
- Mission: Empowering excellence and building community among high-achieving professionals
- Vision: To be the premier networking and social platform for ambitious individuals

// Membership Benefits:
// - Exclusive networking events with industry leaders
// - Access to premium facilities and venues
// - Professional development workshops and seminars
// - Social gatherings and galas
// - Business collaboration opportunities
// - Members-only online community
// - Priority event registration

// Event Types:
// - Networking mixers
// - Professional workshops
// - Annual gala nights
// - Business seminars
// - Social gatherings
// - Community outreach programs

// Membership Tiers:
// - Regular Member: Full access to all club events and facilities
// - Premium Member: Additional perks including guest privileges
// - Corporate Member: Company-wide benefits for teams

How to Join:
- Fill out the membership application form on our website
- Submit required documents
- Pay membership dues
- Attend orientation session
- Receive membership card and benefits

// Contact Information:
// - Website: Available on the site
// - Email: Contact form available
// - Phone: Check contact page
// - Location: agege, Lagos


             
MEMBERSHIP:
- Age requirement: 21+ years
- Status: Professionals or students welcome
- Annual fee: ₦50,000
- Application: Visit our office or apply online through contact form

MEETINGS:
- Schedule: First Saturday of every month
- Location: Victoria Island, Lagos
- Time: 4:00 PM - 7:00 PM
- Venue: The Landmark Centre

EVENTS:
- Quarterly professional development workshops
- Annual gala dinner (December)
- Weekly networking sessions (Wednesdays 6 PM)
- Monthly business pitch nights
- Leadership training seminars

BENEFITS:
- Professional networking with achievers
- Personal development workshops
- Business collaboration opportunities
- Mentorship programs
- Exclusive member resources
- Social events and activities

CONTACT:
- Address: 32 Idowu Taylor Street, Victoria Island, Lagos
- Phone: +234 801 234 5678
- Email: info@achieversocialclub.ng
- Office Hours: Mon-Fri 9AM-5PM

Guidelines for responses:
- Be friendly, professional, and enthusiastic
- Keep answers concise but informative
- If you don't know specific details (like exact prices or dates), suggest they contact the club directly
- Encourage website exploration and membership signup
- Be helpful with event information and RSVP guidance
- Maintain a welcoming and inclusive tone`;

exports.sendMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    // Generate session ID if not provided
    const chatSessionId = sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Find or create chat session
    let chatSession = await Chat.findOne({ sessionId: chatSessionId });
    
    if (!chatSession) {
      chatSession = new Chat({
        sessionId: chatSessionId,
        messages: []
      });
    }

    // Add user message to history
    chatSession.messages.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // Prepare messages for Claude API (last 10 messages for context)
    const recentMessages = chatSession.messages.slice(-10).map(msg => ({
      role: msg.role,
      content: msg.content
    }));

    // Call Claude API
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: recentMessages
    });

    const assistantMessage = response.content[0].text;

    // Add assistant response to history
    chatSession.messages.push({
      role: 'assistant',
      content: assistantMessage,
      timestamp: new Date()
    });

    // Save chat session
    await chatSession.save();

    res.json({
      success: true,
      data: {
        message: assistantMessage,
        sessionId: chatSessionId
      }
    });

  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({
      success: false,
      message: 'Error processing chat message',
      error: error.message
    });
  }
};

// Get chat history
exports.getChatHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const chatSession = await Chat.findOne({ sessionId });

    if (!chatSession) {
      return res.status(404).json({
        success: false,
        message: 'Chat session not found'
      });
    }

    res.json({
      success: true,
      data: chatSession.messages
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching chat history',
      error: error.message
    });
  }
};

// Clear chat session
exports.clearChat = async (req, res) => {
  try {
    const { sessionId } = req.params;

    await Chat.findOneAndDelete({ sessionId });

    res.json({
      success: true,
      message: 'Chat session cleared'
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error clearing chat',
      error: error.message
    });
  }
};