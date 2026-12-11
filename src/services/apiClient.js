/**
 * Backend-ready API client wrapper for future Node.js + Express + MongoDB integration.
 * Set VITE_API_BASE_URL in .env when switching from localStorage mock persistence to REST endpoints.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export async function apiRequest(endpoint, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('Offline mock mode: VITE_API_BASE_URL is not configured.');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  return response.json();
}
