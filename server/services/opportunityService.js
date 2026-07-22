const OpportunityModel = require('../models/opportunityModel');

const ALLOWED_CATEGORIES = ['Job', 'Internship', 'Hackathon', 'Scholarship', 'Research Funding'];

class OpportunityService {
    /**
     * Get paginated opportunities list with search & filter parameters
     */
    static async getOpportunities(queryOptions) {
        let { page = 1, limit = 10, category, sortBy } = queryOptions;

        page = parseInt(page, 10);
        limit = parseInt(limit, 10);

        if (isNaN(page) || page < 1) page = 1;
        if (isNaN(limit) || limit < 1 || limit > 100) limit = 10;

        if (category && !ALLOWED_CATEGORIES.includes(category)) {
            const error = new Error(`Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`);
            error.statusCode = 400;
            throw error;
        }

        const { opportunities, totalCount } = await OpportunityModel.findAll({
            ...queryOptions,
            page,
            limit,
            sortBy
        });

        const totalPages = Math.ceil(totalCount / limit) || 1;

        return {
            opportunities,
            pagination: {
                totalCount,
                totalPages,
                currentPage: page,
                limit
            }
        };
    }

    /**
     * Get single opportunity detail by ID
     */
    static async getOpportunityById(id) {
        const opportunityId = parseInt(id, 10);
        if (isNaN(opportunityId)) {
            const error = new Error('Invalid opportunity ID');
            error.statusCode = 400;
            throw error;
        }

        const opportunity = await OpportunityModel.findById(opportunityId);
        if (!opportunity) {
            const error = new Error('Opportunity not found');
            error.statusCode = 404;
            throw error;
        }

        return opportunity;
    }

    /**
     * Create a new opportunity (Admin)
     */
    static async createOpportunity(data) {
        const { title, description, category, organization, application_url } = data;

        if (!title || !description || !category || !organization || !application_url) {
            const error = new Error('Title, description, category, organization, and application_url are required');
            error.statusCode = 400;
            throw error;
        }

        if (!ALLOWED_CATEGORIES.includes(category)) {
            const error = new Error(`Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`);
            error.statusCode = 400;
            throw error;
        }

        const newId = await OpportunityModel.create(data);
        return await OpportunityModel.findById(newId);
    }

    /**
     * Update an existing opportunity (Admin)
     */
    static async updateOpportunity(id, data) {
        const opportunityId = parseInt(id, 10);
        if (isNaN(opportunityId)) {
            const error = new Error('Invalid opportunity ID');
            error.statusCode = 400;
            throw error;
        }

        const existing = await OpportunityModel.findById(opportunityId);
        if (!existing) {
            const error = new Error('Opportunity not found');
            error.statusCode = 404;
            throw error;
        }

        const updatedFields = {
            title: data.title || existing.title,
            description: data.description || existing.description,
            category: data.category || existing.category,
            organization: data.organization || existing.organization,
            location: data.location || existing.location,
            eligibility: data.eligibility || existing.eligibility,
            salary_or_prize: data.salary_or_prize || existing.salary_or_prize,
            application_url: data.application_url || existing.application_url,
            deadline: data.deadline || existing.deadline,
            skills_required: data.skills_required || existing.skills_required,
            logo: data.logo || existing.logo
        };

        if (updatedFields.category && !ALLOWED_CATEGORIES.includes(updatedFields.category)) {
            const error = new Error(`Invalid category. Allowed values: ${ALLOWED_CATEGORIES.join(', ')}`);
            error.statusCode = 400;
            throw error;
        }

        await OpportunityModel.update(opportunityId, updatedFields);
        return await OpportunityModel.findById(opportunityId);
    }

    /**
     * Delete an opportunity (Admin)
     */
    static async deleteOpportunity(id) {
        const opportunityId = parseInt(id, 10);
        if (isNaN(opportunityId)) {
            const error = new Error('Invalid opportunity ID');
            error.statusCode = 400;
            throw error;
        }

        const existing = await OpportunityModel.findById(opportunityId);
        if (!existing) {
            const error = new Error('Opportunity not found');
            error.statusCode = 404;
            throw error;
        }

        await OpportunityModel.delete(opportunityId);
        return true;
    }
}

module.exports = OpportunityService;
