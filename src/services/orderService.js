import { apiRequest } from './apiClient';

export const orderService = {
  async createOrder(payload) {
    if (import.meta.env.VITE_API_BASE_URL) {
      return apiRequest('/api/orders', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    return payload;
  },
};
