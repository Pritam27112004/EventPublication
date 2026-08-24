import api from './api';

export const registrationService = {
  // Register participant for an event
  register: async (eventId, registrationData) => {
    const response = await api.post(`/events/${eventId}/register`, registrationData);
    return response.data;
  },

  // Check if an email is already registered for an event
  checkRegistration: async (eventId, email) => {
    const response = await api.get(`/events/${eventId}/check-registration`, {
      params: { email },
    });
    return response.data;
  },
};

export default registrationService;

