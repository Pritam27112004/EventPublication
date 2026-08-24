import api from './api';

export const adminService = {
  // Authentication
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/auth/profile', data);
    return response.data;
  },

  // Dashboard Analytics
  getDashboard: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  // Event Management
  getEvents: async (params = {}) => {
    const response = await api.get('/admin/events', { params });
    return response.data;
  },

  getEventById: async (id) => {
    const response = await api.get(`/admin/events/${id}`);
    return response.data;
  },

  createEvent: async (eventData) => {
    const response = await api.post('/admin/events', eventData);
    return response.data;
  },

  updateEvent: async (id, eventData) => {
    const response = await api.put(`/admin/events/${id}`, eventData);
    return response.data;
  },

  deleteEvent: async (id) => {
    const response = await api.delete(`/admin/events/${id}`);
    return response.data;
  },

  // Participant Management
  getEventParticipants: async (id, params = {}) => {
    const response = await api.get(`/admin/events/${id}/participants`, { params });
    return response.data;
  },

  // Export Participants Excel
  exportParticipants: async (id, eventName = 'event') => {
    const response = await api.get(`/admin/events/${id}/participants/export`, {
      responseType: 'blob',
    });

    const safeName = eventName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '_')
      .slice(0, 30);
    const filename = `IEEE_CS_${safeName}_participants.xlsx`;

    // Create a download link for the blob
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

    return true;
  },
};

export default adminService;

