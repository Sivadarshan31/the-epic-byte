const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notificationController');
const { authenticateJWT } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/notifications
 * @access  Private
 */
router.get('/', authenticateJWT, NotificationController.getNotifications);

/**
 * @route   PATCH /api/notifications/read-all
 * @access  Private
 */
router.patch('/read-all', authenticateJWT, NotificationController.markAllAsRead);

/**
 * @route   PATCH /api/notifications/:id/read
 * @access  Private
 */
router.patch('/:id/read', authenticateJWT, NotificationController.markAsRead);

/**
 * @route   DELETE /api/notifications/:id
 * @access  Private
 */
router.delete('/:id', authenticateJWT, NotificationController.deleteNotification);

module.exports = router;
