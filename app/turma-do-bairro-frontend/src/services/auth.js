import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function loginRequest(email, senha) {
  // enviar campo "password" conforme user_controller.py
  const payload = { email, password: senha };
  const resp = await axios.post(`${API_BASE}/users/login`, payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  return resp.data;
}