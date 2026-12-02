import { apiRequest } from './client'
export function loginRequest (username, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 })
  })
}
export function registerRequest (details) {
  return apiRequest('/users/add', {
    method: 'POST',
    body: JSON.stringify(details)
  })
}
