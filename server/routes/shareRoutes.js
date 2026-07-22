const express = require('express');
const router = express.Router();
const ShareController = require('../controllers/shareController');
const { authenticateJWT } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/share/email
 * @desc    Send email containing opportunity details to a recipient
 * @access  Private (Protected by JWT)
 */
router.post('/email', authenticateJWT, ShareController.shareViaEmail);

module.exports = router;
