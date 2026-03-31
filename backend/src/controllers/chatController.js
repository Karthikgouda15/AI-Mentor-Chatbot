const Session = require('../models/Session');
const Message = require('../models/Message');
const { getAIResponse } = require('../services/aiService');
const path = require('path');

// @desc    Send a message and get AI response
// @route   POST /api/chat
// @access  Private
exports.sendMessage = async (req, res) => {
  try {
    const { message, sessionId } = req.body;
    const userId = req.user._id;
    const attachedFile = req.file || null;

    if (!message && !attachedFile) {
      return res.status(400).json({ message: 'Message or attachment is required' });
    }

    let currentSessionId = sessionId;

    // Create a new session if not provided
    if (!currentSessionId) {
      const title = message
        ? message.substring(0, 30) + (message.length > 30 ? '...' : '')
        : attachedFile.originalname.substring(0, 30);
      const newSession = await Session.create({ userId, title });
      currentSessionId = newSession._id;
    }

    // Build attachment metadata if a file was uploaded
    let attachmentData = null;
    if (attachedFile) {
      attachmentData = {
        url: `/uploads/chat/${attachedFile.filename}`,
        fileType: attachedFile.mimetype,
        fileName: attachedFile.originalname,
      };
    }

    // Save user message with optional attachment
    const userMessage = await Message.create({
      userId,
      sessionId: currentSessionId,
      role: 'user',
      message: message || '',
      attachment: attachmentData || {},
    });

    // Get conversation history for context (last 10 messages)
    const history = await Message.find({ sessionId: currentSessionId })
      .sort({ createdAt: 1 })
      .limit(10);

    const formattedHistory = history.map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.message,
    }));

    // Get AI response — pass file path if image attached
    const aiResponseText = await getAIResponse(formattedHistory, attachedFile);

    // Save AI response
    const aiMessage = await Message.create({
      userId,
      sessionId: currentSessionId,
      role: 'assistant',
      message: aiResponseText,
    });

    res.status(200).json({
      sessionId: currentSessionId,
      userMessage,
      aiMessage,
    });
  } catch (error) {
    console.error('sendMessage error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all sessions for a user
// @route   GET /api/chat/sessions
// @access  Private
exports.getSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ userId: req.user._id }).sort({
      updatedAt: -1,
    });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get message history for a session
// @route   GET /api/chat/history/:sessionId
// @access  Private
exports.getChatHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = await Message.find({
      sessionId,
      userId: req.user._id,
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a session
// @route   DELETE /api/chat/sessions/:sessionId
// @access  Private
exports.deleteSession = async (req, res) => {
  try {
    const { sessionId } = req.params;
    await Session.findOneAndDelete({ _id: sessionId, userId: req.user._id });
    await Message.deleteMany({ sessionId, userId: req.user._id });
    res.json({ message: 'Session deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
