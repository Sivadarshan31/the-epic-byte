import api from './api';

export const aiService = {
  /**
   * Send user message to AI Career Agent backend
   * POST /api/ai/chat
   * @param {string} message 
   * @returns {Promise<{ success: boolean, answer: string, results: Array }>}
   */
  chat: async (message) => {
    const response = await api.post('/ai/chat', { message });
    return response.data;
  },
};

export default aiService;
