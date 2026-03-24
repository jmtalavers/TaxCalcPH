const API_URL = '/api';

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }
  return response.json();
};

export const api = {
  // Auth
  login: (credentials: any) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  
  // Blog Posts
  getPosts: () => apiFetch('/posts'),
  createPost: (post: any) => apiFetch('/posts', { method: 'POST', body: JSON.stringify(post) }),
  updatePost: (id: string, post: any) => apiFetch(`/posts/${id}`, { method: 'PUT', body: JSON.stringify(post) }),
  deletePost: (id: string) => apiFetch(`/posts/${id}`, { method: 'DELETE' }),
  
  // LGU Rates
  getRates: () => apiFetch('/rates'),
  createRate: (rate: any) => apiFetch('/rates', { method: 'POST', body: JSON.stringify(rate) }),
  updateRate: (id: string, rate: any) => apiFetch(`/rates/${id}`, { method: 'PUT', body: JSON.stringify(rate) }),
  deleteRate: (id: string) => apiFetch(`/rates/${id}`, { method: 'DELETE' }),
  
  // Locations
  getLocations: () => apiFetch('/locations'),
  createLocation: (location: any) => apiFetch('/locations', { method: 'POST', body: JSON.stringify(location) }),
  updateLocation: (id: string, location: any) => apiFetch(`/locations/${id}`, { method: 'PUT', body: JSON.stringify(location) }),
  deleteLocation: (id: string) => apiFetch(`/locations/${id}`, { method: 'DELETE' }),

  // Users
  getUsers: () => apiFetch('/users'),
  createUser: (user: any) => apiFetch('/users', { method: 'POST', body: JSON.stringify(user) }),
  updateUser: (id: string, user: any) => apiFetch(`/users/${id}`, { method: 'PUT', body: JSON.stringify(user) }),
  deleteUser: (id: string) => apiFetch(`/users/${id}`, { method: 'DELETE' }),
};
