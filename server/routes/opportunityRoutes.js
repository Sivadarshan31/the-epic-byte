const express = require('express');
const router = express.Router();
const OpportunityController = require('../controllers/opportunityController');
const { authenticateJWT, authorizeRoles } = require('../middleware/authMiddleware');

/**
 * @route   GET /api/opportunities
 * @desc    Fetch all opportunities with filtering, sorting & pagination
 * @access  Public
 */
router.get('/', OpportunityController.getOpportunities);

/**
 * @route   GET /api/opportunities/:id
 * @desc    Fetch single opportunity details by ID
 * @access  Public
 */
router.get('/:id', OpportunityController.getOpportunityById);

/**
 * @route   POST /api/opportunities
 * @desc    Create a new opportunity
 * @access  Private (Admin Only)
 */
router.post('/', authenticateJWT, authorizeRoles('admin'), OpportunityController.createOpportunity);

/**
 * @route   PUT /api/opportunities/:id
 * @desc    Update an existing opportunity
 * @access  Private (Admin Only)
 */
router.put('/:id', authenticateJWT, authorizeRoles('admin'), OpportunityController.updateOpportunity);

/**
 * @route   DELETE /api/opportunities/:id
 * @desc    Delete an opportunity
 * @access  Private (Admin Only)
 */
router.delete('/:id', authenticateJWT, authorizeRoles('admin'), OpportunityController.deleteOpportunity);

module.exports = router;
