const NotificationService = require('../services/notificationService');
const { successResponse } = require('../utils/apiResponse');

class NotificationController {
    /**
     * GET /api/notifications
     */
    static async getNotifications(req, res, next) {
        try {
            const userId = req.user.id;
            const result = await NotificationService.getUserNotifications(userId);
            return successResponse(res, 200, 'Notifications retrieved successfully', result);
        } catch (err) {
            next(err);
        }
    }

    /**
     * PATCH /api/notifications/:id/read
     */
    static async markAsRead(req, res, next) {
        try {
            const userId = req.user.id;
            const { id } = req.params;
            await NotificationService.markAsRead(id, userId);
            return successResponse(res, 200, 'Notification marked as read');
        } catch (err) {
            next(err);
        }
    }

    /**
     * PATCH /api/notifications/read-all
     */
    static async markAllAsRead(req, res, next) {
        try {
            const userId = req.user.id;
            await NotificationService.markAllAsRead(userId);
            return successResponse(res, 200, 'All notifications marked as read');
        } catch (err) {
            next(err);
        }
    }

    /**
     * DELETE /api/notifications/:id
     */
    static async deleteNotification(req, res, next) {
        try {
            const userId = req.user.id;
            const { id } = req.params;
            await NotificationService.deleteNotification(id, userId);
            return successResponse(res, 200, 'Notification deleted successfully');
        } catch (err) {
            next(err);
        }
    }
}

module.exports = NotificationController;
