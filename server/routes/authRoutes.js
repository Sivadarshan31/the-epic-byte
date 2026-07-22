const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authenticateJWT } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new user account
 * @access  Public
 */
router.post('/register', AuthController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user & return JWT token
 * @access  Public
 */
router.post('/login', AuthController.login);

/**
 * @route   GET /api/auth/me
 * @desc    Get currently authenticated user details
 * @access  Private (Protected by JWT)
 */
router.get('/me', authenticateJWT, AuthController.getCurrentUser);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user (Session clearance on client)
 * @access  Public / Private
 */
router.post('/logout', AuthController.logout);

module.exports = router;
