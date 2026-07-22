const express = require('express');
const router = express.Router();
const healthController = require('../controllers/healthController');

/**
 * @route   GET /api/health
 * @desc    Check backend service and database health status
 * @access  Public
 */
router.get('/health', healthController.getHealthStatus);

module.exports = router;
