const express = require('express');
const router = express.Router();
const BookmarkController = require('../controllers/bookmarkController');
const { authenticateJWT } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/bookmarks
 * @desc    Fetch current user's bookmarked opportunities
 * @access  Private (Protected by JWT)
 */
router.get('/', authenticateJWT, BookmarkController.getBookmarks);

/**
 * @route   POST /api/bookmarks
 * @desc    Save opportunity to bookmarks
 * @access  Private (Protected by JWT)
 */
router.post('/', authenticateJWT, BookmarkController.createBookmark);

/**
 * @route   DELETE /api/bookmarks/:id
 * @desc    Remove bookmark by ID
 * @access  Private (Protected by JWT)
 */
router.delete('/:id', authenticateJWT, BookmarkController.deleteBookmark);

module.exports = router;
