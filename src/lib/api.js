const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Get token from localStorage
function getToken() {
  return localStorage.getItem('frolic_token');
}

// Save token to localStorage
export function saveToken(token) {
  localStorage.setItem('frolic_token', token);
}

// Remove token from localStorage
export function clearToken() {
  localStorage.removeItem('frolic_token');
}

// Central fetch with automatic JWT header
async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers,
    ...options,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  // Auth
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body) => request('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  getMe: () => request('/auth/me'),

  // Institutes
  getInstitutes: () => request('/institutes'),
  createInstitute: (body) => request('/institutes', { method: 'POST', body: JSON.stringify(body) }),
  updateInstitute: (id, body) => request(`/institutes/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteInstitute: (id) => request(`/institutes/${id}`, { method: 'DELETE' }),

  // Departments
  getDepartments: () => request('/departments'),
  createDepartment: (body) => request('/departments', { method: 'POST', body: JSON.stringify(body) }),
  updateDepartment: (id, body) => request(`/departments/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteDepartment: (id) => request(`/departments/${id}`, { method: 'DELETE' }),

  // Events
  getEvents: () => request('/events'),
  createEvent: (body) => request('/events', { method: 'POST', body: JSON.stringify(body) }),
  updateEvent: (id, body) => request(`/events/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteEvent: (id) => request(`/events/${id}`, { method: 'DELETE' }),

  // Groups
  getGroups: () => request('/groups'),
  createGroup: (body) => request('/groups', { method: 'POST', body: JSON.stringify(body) }),
  updateGroup: (id, body) => request(`/groups/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteGroup: (id) => request(`/groups/${id}`, { method: 'DELETE' }),

  // Participants
  getParticipants: () => request('/participants'),
  createParticipant: (body) => request('/participants', { method: 'POST', body: JSON.stringify(body) }),
  updateParticipant: (id, body) => request(`/participants/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteParticipant: (id) => request(`/participants/${id}`, { method: 'DELETE' }),

  // Winners
  getWinners: () => request('/winners'),
  createWinner: (body) => request('/winners', { method: 'POST', body: JSON.stringify(body) }),
  updateWinner: (id, body) => request(`/winners/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteWinner: (id) => request(`/winners/${id}`, { method: 'DELETE' }),
};
