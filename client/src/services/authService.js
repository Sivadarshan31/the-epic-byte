import api from './api';

export const authService = {
  /**
   * Register a new user account
   * POST /api/auth/register
   */
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  /**
   * Login user and retrieve JWT token
   * POST /api/auth/login
   */
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  /**
   * Fetch currently authenticated user session
   * GET /api/auth/me
   */
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  /**
   * Logout user session
   * POST /api/auth/logout
   */
  logout: async () => {
    try {
      const response = await api.post('/auth/logout');
      return response.data;
    } catch (error) {
      console.warn('Logout API error:', error);
      return { success: true };
    }
  },
};

export default authService;
