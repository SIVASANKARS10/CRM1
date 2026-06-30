const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

function getToken(): string | null {
  return localStorage.getItem('pulse_token');
}

async function request(path: string, options: RequestInit = {}): Promise<any> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  // Auth
  login: (email: string, password: string) => request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: (payload: Record<string, unknown>) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  getMe: () => request('/auth/me'),

  // Leads
  getLeads: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/leads${qs ? `?${qs}` : ''}`);
  },
  getLead: (id: string) => request(`/leads/${id}`),
  createLead: (payload: Record<string, unknown>) => request('/leads', { method: 'POST', body: JSON.stringify(payload) }),
  updateLead: (id: string, payload: Record<string, unknown>) => request(`/leads/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteLead: (id: string) => request(`/leads/${id}`, { method: 'DELETE' }),
  bulkDeleteLeads: (ids: string[]) => request('/leads/bulk-delete', { method: 'POST', body: JSON.stringify({ ids }) }),
  bulkAssignLeads: (ids: string[], assignedTo: string) => request('/leads/bulk-assign', { method: 'POST', body: JSON.stringify({ ids, assignedTo }) }),
  getLeadStats: () => request('/leads/stats/summary'),

  // Activities
  getActivities: (leadId?: string) => request(`/activities${leadId ? `?lead=${leadId}` : ''}`),
  createActivity: (payload: Record<string, unknown>) => request('/activities', { method: 'POST', body: JSON.stringify(payload) }),

  // Tasks
  getTasks: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/tasks${qs ? `?${qs}` : ''}`);
  },
  createTask: (payload: Record<string, unknown>) => request('/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  updateTask: (id: string, payload: Record<string, unknown>) => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteTask: (id: string) => request(`/tasks/${id}`, { method: 'DELETE' }),

  // Users
  getUsers: () => request('/users'),
  inviteUser: (payload: Record<string, unknown>) => request('/users/invite', { method: 'POST', body: JSON.stringify(payload) }),
  updateUser: (id: string, payload: Record<string, unknown>) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  toggleUserActive: (id: string) => request(`/users/${id}/toggle-active`, { method: 'PUT' }),

  // Notifications
  getNotifications: () => request('/notifications'),
  markNotificationRead: (id: string) => request(`/notifications/${id}/read`, { method: 'PUT' }),
  markAllNotificationsRead: () => request('/notifications/read-all', { method: 'PUT' }),

  // Analytics
  getMonthlyTrends: () => request('/analytics/monthly'),
  getSourceBreakdown: () => request('/analytics/sources'),
  getPipelineBreakdown: () => request('/analytics/pipeline'),
  getTeamPerformance: () => request('/analytics/team'),
};

export function setToken(token: string) {
  localStorage.setItem('pulse_token', token);
}

export function clearToken() {
  localStorage.removeItem('pulse_token');
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
