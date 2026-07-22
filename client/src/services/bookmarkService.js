import api from './api';

export const bookmarkService = {
  /**
   * Fetch current user's bookmarked opportunities
   * GET /api/bookmarks
   */
  getBookmarks: async () => {
    const response = await api.get('/bookmarks');
    return response.data;
  },

  /**
   * Save an opportunity to bookmarks
   * POST /api/bookmarks
   * @param {number} opportunityId 
   */
  saveBookmark: async (opportunityId) => {
    const response = await api.post('/bookmarks', { opportunity_id: opportunityId });
    return response.data;
  },

  /**
   * Remove bookmark by ID
   * DELETE /api/bookmarks/:id
   * @param {number} id 
   */
  removeBookmark: async (id) => {
    const response = await api.delete(`/bookmarks/${id}`);
    return response.data;
  },
};

export default bookmarkService;
