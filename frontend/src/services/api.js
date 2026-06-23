import axios from 'axios';

// Base API instance (proxied via Vite configuration in dev)
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const ticketService = {
  // Fetch tickets with optional filters
  getTickets: async (filters = {}) => {
    const response = await api.get('/tickets', { params: filters });
    return response.data;
  },

  // Fetch a single ticket by ID
  getTicket: async (id) => {
    const response = await api.get(`/tickets/${id}`);
    return response.data;
  },

  // Create a new support ticket
  createTicket: async (ticketData) => {
    const response = await api.post('/tickets', ticketData);
    return response.data;
  },

  // Update a ticket's status
  updateTicketStatus: async (id, status) => {
    const response = await api.put(`/tickets/${id}`, { status });
    return response.data;
  },

  // Delete a ticket
  deleteTicket: async (id) => {
    const response = await api.delete(`/tickets/${id}`);
    return response.data;
  }
};

export const dashboardService = {
  // Fetch main KPI statistics
  getStats: async () => {
    const response = await api.get('/dashboard/stats');
    return response.data;
  },

  // Fetch category distribution data
  getCategories: async () => {
    const response = await api.get('/dashboard/categories');
    return response.data;
  },

  // Fetch priority distribution data
  getPriorities: async () => {
    const response = await api.get('/dashboard/priorities');
    return response.data;
  },

  // Fetch status distribution data
  getStatus: async () => {
    const response = await api.get('/dashboard/status');
    return response.data;
  },

  // Fetch creation timeline data
  getTimeline: async () => {
    const response = await api.get('/dashboard/timeline');
    return response.data;
  },

  // Get active configurations (Supabase vs Local Mock DB and Gemini status)
  getSystemStatus: async () => {
    const response = await axios.get('/api/status');
    return response.data;
  }
};

export default api;
