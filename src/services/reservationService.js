import { apiRequest } from './apiClient';

export const reservationService = {
  async createReservation(payload) {
    if (import.meta.env.VITE_API_BASE_URL) {
      return apiRequest('/api/reservations', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return payload;
  },
};
