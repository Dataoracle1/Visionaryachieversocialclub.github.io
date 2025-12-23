const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

const openaiKey = process.env.OPENAI_API_KEY;
router.post('/', async (req, res) => {
  if (!openaiKey) {
    return res.status(500).send('OpenAI API key not configured');
  }


  const { message } = req.body;

   res.send('Message received and processed');
});
// Send message to chatbot
router.post('/message', chatController.sendMessage);

// Get chat history
router.get('/history/:sessionId', chatController.getChatHistory);

// Clear chat session
router.delete('/clear/:sessionId', chatController.clearChat);

module.exports = router;