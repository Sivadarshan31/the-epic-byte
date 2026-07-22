const OpportunityService = require('../services/opportunityService');
const { successResponse } = require('../utils/apiResponse');

class OpportunityController {
    /**
     * GET /api/opportunities
     * List opportunities with filtering, sorting & pagination
     */
    static async getOpportunities(req, res, next) {
        try {
            const result = await OpportunityService.getOpportunities(req.query);
            return res.status(200).json({
                success: true,
                message: 'Opportunities retrieved successfully',
                data: result.opportunities,
                pagination: result.pagination
            });
        } catch (err) {
            next(err);
        }
    }

    /**
     * GET /api/opportunities/:id
     * Get single opportunity detail by ID
     */
    static async getOpportunityById(req, res, next) {
        try {
            const opportunity = await OpportunityService.getOpportunityById(req.params.id);
            return successResponse(res, 200, 'Opportunity details retrieved successfully', opportunity);
        } catch (err) {
            next(err);
        }
    }

    /**
     * POST /api/opportunities
     * Create a new opportunity (Admin only)
     */
    static async createOpportunity(req, res, next) {
        try {
            const opportunity = await OpportunityService.createOpportunity(req.body);
            return successResponse(res, 201, 'Opportunity created successfully', opportunity);
        } catch (err) {
            next(err);
        }
    }

    /**
     * PUT /api/opportunities/:id
     * Update an opportunity by ID (Admin only)
     */
    static async updateOpportunity(req, res, next) {
        try {
            const opportunity = await OpportunityService.updateOpportunity(req.params.id, req.body);
            return successResponse(res, 200, 'Opportunity updated successfully', opportunity);
        } catch (err) {
            next(err);
        }
    }

    /**
     * DELETE /api/opportunities/:id
     * Delete an opportunity by ID (Admin only)
     */
    static async deleteOpportunity(req, res, next) {
        try {
            await OpportunityService.deleteOpportunity(req.params.id);
            return successResponse(res, 200, 'Opportunity deleted successfully');
        } catch (err) {
            next(err);
        }
    }
}

module.exports = OpportunityController;
