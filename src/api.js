const API_BASE = '/api';

export function getStoredAdminToken() {
  try {
    return sessionStorage.getItem('neg_admin_token') || '';
  } catch {
    return '';
  }
}

async function request(path, options = {}) {
  const token = getStoredAdminToken();
  const authHeader = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...authHeader, ...(options.headers || {}) },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getUniversities: () => request('/universities'),
  searchCatalog: (query, limit = 16) =>
    request(`/search?q=${encodeURIComponent(query)}&limit=${encodeURIComponent(limit)}`),
  getCourses: (universityId) => request(`/universities/${encodeURIComponent(universityId)}/courses`),
  getUnits: (courseId) => request(`/courses/${encodeURIComponent(courseId)}/units`),
  getUnitProducts: (unitId) => request(`/units/${encodeURIComponent(unitId)}/products`),
  generateStudyGuide: (unitId, candidateName = '', cohortLabel = '') =>
    request(`/generate/study-guide/${encodeURIComponent(unitId)}?candidateName=${encodeURIComponent(candidateName)}&cohortLabel=${encodeURIComponent(cohortLabel)}`),
  generateExamSet: (unitId, setLetter = 'A', candidateName = '', cohortLabel = '') =>
    request(`/generate/exam-set/${encodeURIComponent(unitId)}/${encodeURIComponent(setLetter)}?candidateName=${encodeURIComponent(candidateName)}&cohortLabel=${encodeURIComponent(cohortLabel)}`),
  validatePromo: (code) => request('/promo/validate', { method: 'POST', body: JSON.stringify({ code }) }),
  createOrder: (payload) => request('/orders', { method: 'POST', body: JSON.stringify(payload) }),
  getOrders: (email = '') => request(`/orders${email ? `?email=${encodeURIComponent(email)}` : ''}`),
  // Admin Auth, Clinical Image Lab & CRUD
  adminLogin: (password) => request('/admin/login', { method: 'POST', body: JSON.stringify({ password }) }),
  adminLogout: () => request('/admin/logout', { method: 'POST' }),
  checkAdminSession: (token) =>
    request(`/admin/session${token ? `?adminToken=${encodeURIComponent(token)}` : ''}`),
  getClinicalLabAssets: () => request('/admin/clinical-lab'),
  syncClinicalLabAssets: () => request('/admin/clinical-lab/sync', { method: 'POST' }),
  saveClinicalLabAudit: (payload) => request('/admin/clinical-lab/audit', { method: 'POST', body: JSON.stringify(payload) }),
  assignClinicalLabExhibit: (payload) => request('/admin/clinical-lab/assign', { method: 'POST', body: JSON.stringify(payload) }),
  createUniversity: (payload) => request('/admin/universities', { method: 'POST', body: JSON.stringify(payload) }),
  deleteUniversity: (id) => request(`/admin/universities/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  createCourse: (payload) => request('/admin/courses', { method: 'POST', body: JSON.stringify(payload) }),
  deleteCourse: (id) => request(`/admin/courses/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  createUnit: (payload) => request('/admin/units', { method: 'POST', body: JSON.stringify(payload) }),
  deleteUnit: (id) => request(`/admin/units/${encodeURIComponent(id)}`, { method: 'DELETE' })
};
