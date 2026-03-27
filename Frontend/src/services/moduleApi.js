import api from './api';

export async function fetchWithFallback(endpoint, fallbackData, params = {}) {
  try {
    const response = await api.get(endpoint, { params });
    const items = response?.data?.data ?? [];
    if (!Array.isArray(items) || items.length === 0) {
      return { data: fallbackData, isFallback: true };
    }
    return { data: items, isFallback: false };
  } catch {
    return { data: fallbackData, isFallback: true };
  }
}
