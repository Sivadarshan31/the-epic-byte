const express = require('express');
const router = express.Router();
const AIController = require('../controllers/aiController');

/**
 * @route   POST /api/ai/chat
 * @desc    Process student career query, search matching opportunities, and return AI agent guidance
 * @access  Public
 */
router.post('/chat', AIController.chat);

module.exports = router;
