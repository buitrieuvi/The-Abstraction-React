const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7219/api/v1'
let accessToken = sessionStorage.getItem('ta-access-token')

export function setAccessToken(token) {
  accessToken = token || null
  if (accessToken) sessionStorage.setItem('ta-access-token', accessToken)
  else sessionStorage.removeItem('ta-access-token')
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  })
  if (!response.ok) {
    let detail
    try { detail = await response.json() } catch { detail = { message: `Request failed (${response.status})` } }
    const error = new Error(detail.title || detail.detail || detail.message || `Request failed (${response.status})`)
    error.status = response.status
    error.response = { status: response.status, data: detail }
    throw error
  }
  if (response.status === 204) return null
  return response.json()
}

export const authApi = {
  login: payload => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: async payload => {
    await request('/users', { method: 'POST', body: JSON.stringify(payload) })
    return authApi.login({ userName: payload.userName, password: payload.password })
  },
}

export const userApi = {
  list: () => request('/users'),
  get: id => request(`/users/${encodeURIComponent(id)}`),
  profile: id => request(`/users/${encodeURIComponent(id)}/profile`),
}
