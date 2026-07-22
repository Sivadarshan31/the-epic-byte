const BookmarkService = require('../services/bookmarkService');
const { successResponse } = require('../utils/apiResponse');

class BookmarkController {
    /**
     * GET /api/bookmarks
     */
    static async getBookmarks(req, res, next) {
        try {
            const userId = req.user.id;
            const bookmarks = await BookmarkService.getBookmarks(userId);
            return successResponse(res, 200, 'Bookmarks retrieved successfully', bookmarks);
        } catch (err) {
            next(err);
        }
    }

    /**
     * POST /api/bookmarks
     */
    static async createBookmark(req, res, next) {
        try {
            const userId = req.user.id;
            const { opportunity_id } = req.body;
            const result = await BookmarkService.createBookmark(userId, opportunity_id);
            return successResponse(res, 201, result.message, result);
        } catch (err) {
            next(err);
        }
    }

    /**
     * DELETE /api/bookmarks/:id
     */
    static async deleteBookmark(req, res, next) {
        try {
            const userId = req.user.id;
            const { id } = req.params;
            await BookmarkService.deleteBookmark(id, userId);
            return successResponse(res, 200, 'Bookmark removed successfully');
        } catch (err) {
            next(err);
        }
    }
}

module.exports = BookmarkController;
