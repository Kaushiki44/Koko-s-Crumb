import { INITIAL_MENU_ITEMS } from '../data/menuData';
import { apiRequest } from './apiClient';

export const menuService = {
  async listMenu() {
    if (import.meta.env.VITE_API_BASE_URL) {
      return apiRequest('/api/menu');
    }
    const saved = localStorage.getItem('lwb_menu_v1');
    return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
  },
};
