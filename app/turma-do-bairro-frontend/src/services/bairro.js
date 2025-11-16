import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function getBairros() {
  const resp = await axios.get(`${API_BASE}/bairros`);
  return resp.data; // espera array de bairros
}