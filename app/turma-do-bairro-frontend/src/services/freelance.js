import axios from 'axios';
import { getBairros } from './bairro';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function listFreelances({ bairro_id = null, user_id = null } = {}) {
  const params = {};
  if (bairro_id) params.bairro_id = bairro_id;
  if (user_id) params.user_id = user_id;
  const resp = await axios.get(`${API_BASE}/freelances`, { params });
  return resp.data;
}

async function createBairroIfMissing(bairroNome) {
  const bairros = await getBairros();
  const found = bairros.find(b => b.nome.toLowerCase() === (bairroNome || '').toLowerCase());
  if (found) return found.id;
  const resp = await axios.post(`${API_BASE}/bairros`, { nome: bairroNome }, { headers: { 'Content-Type': 'application/json' } });
  return resp.data.id;
}

export async function createFreelance({ title, description, price = 0.0, bairroNome, userId = null }) {
  if (!title || !bairroNome) throw new Error('title e bairro são obrigatórios');

  const bairro_id = await createBairroIfMissing(bairroNome);

  const payload = { title, description, price, bairro: bairro_id };
  if (userId) payload.user_id = userId;

  const resp = await axios.post(`${API_BASE}/freelances`, payload, { headers: { 'Content-Type': 'application/json' } });
  return resp.data;
}
