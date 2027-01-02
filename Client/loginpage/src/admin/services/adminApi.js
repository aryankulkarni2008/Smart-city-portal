async function adminFetch(path, options = {}) {
  const response = await fetch(`/api/admin${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Unable to process administrator request.');
    error.status = response.status;
    error.errors = data.errors || {};
    throw error;
  }
  return data;
}

export function getAdminAuthStatus() {
  return adminFetch('/auth/status', { method: 'GET' });
}

export function setupPrimaryAdmin(payload) {
  return adminFetch('/auth/setup', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginAdmin(payload) {
  return adminFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function logoutAdmin() {
  return adminFetch('/auth/logout', { method: 'POST' });
}

export function submitAdminRegistration(payload) {
  return adminFetch('/registrations', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchNotifications() {
  return adminFetch('/notifications', { method: 'GET' });
}

export function markNotificationRead(requestId) {
  return adminFetch(`/notifications/${encodeURIComponent(requestId)}/read`, {
    method: 'PATCH',
  });
}

export function markAllNotificationsRead() {
  return adminFetch('/notifications/read-all', {
    method: 'PATCH',
  });
}

export function fetchRegistrationRequests({ search = '', category = '', status = '', sort = 'newest' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (category) params.set('category', category);
  if (status) params.set('status', status);
  if (sort) params.set('sort', sort);
  const query = params.toString();
  return adminFetch(`/requests${query ? `?${query}` : ''}`, { method: 'GET' });
}

export function fetchRegistrationDetails(requestId) {
  return adminFetch(`/requests/${encodeURIComponent(requestId)}`, { method: 'GET' });
}

export function revealBankAccount(requestId) {
  return adminFetch(`/requests/${encodeURIComponent(requestId)}/reveal-bank`, {
    method: 'POST',
  });
}

export function updateRegistrationStatus(requestId, payload) {
  return adminFetch(`/requests/${encodeURIComponent(requestId)}/status`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}
