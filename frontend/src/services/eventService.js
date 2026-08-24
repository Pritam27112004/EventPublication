import api from './api';

export const eventService = {
  // Fetch public events with filters, search, and pagination
  getEvents: async (params = {}) => {
    const response = await api.get('/events', { params });
    return response.data;
  },

  // Fetch a single event by ID or Slug
  getEventById: async (idOrSlug) => {
    const response = await api.get(`/events/${idOrSlug}`);
    return response.data;
  },
};

export default eventService;

