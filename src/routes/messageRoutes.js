const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middleware/auth');

// Send message
router.post('/messages/send', authMiddleware, messageController.sendMessage);

// Get messages
router.get('/messages', authMiddleware, messageController.getMessages);

// Get conversation thread
router.get('/messages/:conversationId', authMiddleware, messageController.getConversation);

module.exports = router;
