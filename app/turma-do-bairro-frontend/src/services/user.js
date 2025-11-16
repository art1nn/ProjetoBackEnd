import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function createUser(name, email, password) {
  const payload = { name, email, password };
  const resp = await axios.post(`${API_BASE}/users`, payload, {
    headers: { 'Content-Type': 'application/json' }
  });
  return resp.data;
}

export async function getUser(userId) {
  const resp = await axios.get(`${API_BASE}/users/${userId}`);
  return resp.data;
}