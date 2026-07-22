const NotificationModel = require('../models/notificationModel');

class NotificationService {
    /**
     * Get user notifications & seed initial welcome/reminder notifications if empty
     */
    static async getUserNotifications(userId) {
        let notifications = await NotificationModel.findByUserId(userId);

        if (!notifications || notifications.length === 0) {
            // Seed 3 realistic default notifications for student user
            await NotificationModel.create(
                userId,
                '⏰ Upcoming Deadline: Summer 2027 AI Research Intern',
                'Application cut-off for DeepScale Labs AI Internship is approaching in 5 days! Complete your strategy application.'
            );
            await NotificationModel.create(
                userId,
                '🚀 New Hackathon Alert: Global Agentic AI Hackathon 2026',
                '$50,000 Total Prize Pool hackathon is now open for university student registrations.'
            );
            await NotificationModel.create(
                userId,
                '📢 System Announcement: AI Matcher Upgrade',
                'Your student profile now automatically receives semantic recommendations for research grants and scholarships.'
            );

            notifications = await NotificationModel.findByUserId(userId);
        }

        const unreadCount = await NotificationModel.countUnread(userId);

        return { notifications, unreadCount };
    }

    static async getUnreadCount(userId) {
        return await NotificationModel.countUnread(userId);
    }

    static async markAsRead(id, userId) {
        return await NotificationModel.markAsRead(id, userId);
    }

    static async markAllAsRead(userId) {
        return await NotificationModel.markAllAsRead(userId);
    }

    static async deleteNotification(id, userId) {
        return await NotificationModel.delete(id, userId);
    }
}

module.exports = NotificationService;
