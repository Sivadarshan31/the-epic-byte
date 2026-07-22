const db = require('../config/db');

class NotificationModel {
    /**
     * Get all notifications for a specific user
     */
    static async findByUserId(userId) {
        const sql = `SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC`;
        return await db.query(sql, [userId]);
    }

    /**
     * Count unread notifications
     */
    static async countUnread(userId) {
        const sql = `SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = 0`;
        const res = await db.get(sql, [userId]);
        return res ? res.count : 0;
    }

    /**
     * Create a notification
     */
    static async create(userId, title, message) {
        const sql = `INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)`;
        const res = await db.run(sql, [userId, title, message]);
        return res.lastID;
    }

    /**
     * Mark single notification as read
     */
    static async markAsRead(id, userId) {
        const sql = `UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?`;
        const res = await db.run(sql, [id, userId]);
        return res.changes > 0;
    }

    /**
     * Mark all notifications as read for a user
     */
    static async markAllAsRead(userId) {
        const sql = `UPDATE notifications SET is_read = 1 WHERE user_id = ?`;
        const res = await db.run(sql, [userId]);
        return res.changes > 0;
    }

    /**
     * Delete notification
     */
    static async delete(id, userId) {
        const sql = `DELETE FROM notifications WHERE id = ? AND user_id = ?`;
        const res = await db.run(sql, [id, userId]);
        return res.changes > 0;
    }
}

module.exports = NotificationModel;
