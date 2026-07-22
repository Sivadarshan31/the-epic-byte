import api from './api';

export const opportunityService = {
  /**
   * Fetch paginated & filtered list of opportunities
   * GET /api/opportunities
   */
  getOpportunities: async (params = {}) => {
    const response = await api.get('/opportunities', { params });
    return response.data;
  },

  /**
   * Fetch single opportunity details by ID
   * GET /api/opportunities/:id
   */
  getOpportunityById: async (id) => {
    const response = await api.get(`/opportunities/${id}`);
    return response.data;
  },

  /**
   * Create new opportunity (Admin)
   * POST /api/opportunities
   */
  createOpportunity: async (data) => {
    const response = await api.post('/opportunities', data);
    return response.data;
  },

  /**
   * Update opportunity by ID (Admin)
   * PUT /api/opportunities/:id
   */
  updateOpportunity: async (id, data) => {
    const response = await api.put(`/opportunities/${id}`, data);
    return response.data;
  },

  /**
   * Delete opportunity by ID (Admin)
   * DELETE /api/opportunities/:id
   */
  deleteOpportunity: async (id) => {
    const response = await api.delete(`/opportunities/${id}`);
    return response.data;
  },
};

export default opportunityService;
