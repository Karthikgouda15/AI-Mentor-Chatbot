const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getSessions,
  getChatHistory,
  deleteSession,
} = require('../controllers/chatController');
const { protect } = require('../middleware/authMiddleware');
const { chatUploader } = require('../services/uploadService');

router.post('/', protect, chatUploader.single('attachment'), sendMessage);
router.get('/sessions', protect, getSessions);
router.get('/history/:sessionId', protect, getChatHistory);
router.delete('/sessions/:sessionId', protect, deleteSession);

module.exports = router;
