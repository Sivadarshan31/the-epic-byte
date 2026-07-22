const BookmarkModel = require('../models/bookmarkModel');
const OpportunityModel = require('../models/opportunityModel');

class BookmarkService {
    /**
     * Get user bookmarks
     */
    static async getBookmarks(userId) {
        if (!userId) {
            const error = new Error('User ID is required');
            error.statusCode = 400;
            throw error;
        }
        return await BookmarkModel.findByUserId(userId);
    }

    /**
     * Save bookmark
     */
    static async createBookmark(userId, opportunityId) {
        if (!userId || !opportunityId) {
            const error = new Error('User ID and Opportunity ID are required');
            error.statusCode = 400;
            throw error;
        }

        const opportunity = await OpportunityModel.findById(opportunityId);
        if (!opportunity) {
            const error = new Error('Opportunity not found');
            error.statusCode = 404;
            throw error;
        }

        const existing = await BookmarkModel.findOne(userId, opportunityId);
        if (existing) {
            return { id: existing.id, message: 'Already bookmarked' };
        }

        const bookmarkId = await BookmarkModel.create(userId, opportunityId);
        return { id: bookmarkId, message: 'Bookmark saved successfully' };
    }

    /**
     * Delete bookmark
     */
    static async deleteBookmark(id, userId) {
        if (!id || !userId) {
            const error = new Error('Bookmark ID and User ID are required');
            error.statusCode = 400;
            throw error;
        }

        const deleted = await BookmarkModel.delete(id, userId);
        if (!deleted) {
            const error = new Error('Bookmark not found or unauthorized');
            error.statusCode = 404;
            throw error;
        }
        return true;
    }
}

module.exports = BookmarkService;
