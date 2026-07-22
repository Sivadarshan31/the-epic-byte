const db = require('../config/db');

class BookmarkModel {
    /**
     * Get all bookmarked opportunities for a user
     * @param {number} userId 
     */
    static async findByUserId(userId) {
        const sql = `
            SELECT b.id as bookmark_id, b.created_at as bookmarked_at, o.* 
            FROM bookmarks b
            JOIN opportunities o ON b.opportunity_id = o.id
            WHERE b.user_id = ?
            ORDER BY b.created_at DESC
        `;
        return await db.query(sql, [userId]);
    }

    /**
     * Check if a specific opportunity is bookmarked by a user
     */
    static async findOne(userId, opportunityId) {
        const sql = `SELECT * FROM bookmarks WHERE user_id = ? AND opportunity_id = ? LIMIT 1`;
        return await db.get(sql, [userId, opportunityId]);
    }

    /**
     * Add a bookmark
     */
    static async create(userId, opportunityId) {
        const sql = `INSERT INTO bookmarks (user_id, opportunity_id) VALUES (?, ?)`;
        const result = await db.run(sql, [userId, opportunityId]);
        return result.lastID;
    }

    /**
     * Remove bookmark by bookmark ID or user_id + opportunity_id
     */
    static async delete(id, userId) {
        const sql = `DELETE FROM bookmarks WHERE (id = ? OR opportunity_id = ?) AND user_id = ?`;
        const result = await db.run(sql, [id, id, userId]);
        return result.changes > 0;
    }
}

module.exports = BookmarkModel;
