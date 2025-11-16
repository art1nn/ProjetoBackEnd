import React, { useState } from 'react';
import { createFreelance } from '../services/freelance';

export default function Freelances() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [bairro, setBairro] = useState('');
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    if (!title || !bairro) {
      setMsg('Título e bairro são obrigatórios.');
      return;
    }
    setLoading(true);
    try {
      const storedUser = localStorage.getItem('user');
      const user = storedUser ? JSON.parse(storedUser) : null;
      const userId = user?.id || null;

      await createFreelance({ title, description, price: parseFloat(price || 0), bairroNome: bairro, userId });
      setMsg('Freelance criado com sucesso!');
      setTitle(''); setDescription(''); setPrice(''); setBairro('');
    } catch (err) {
      setMsg(err?.response?.data?.error || err.message || 'Erro ao criar freelance');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Cadastrar Freelance</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: 640 }}>
        <label>Título</label>
        <input value={title} onChange={e => setTitle(e.target.value)} />
        <label>Descrição</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} />
        <label>Preço</label>
        <input value={price} onChange={e => setPrice(e.target.value)} />
        <label>Bairro (nome)</label>
        <input value={bairro} onChange={e => setBairro(e.target.value)} />
        <div style={{ marginTop: 12 }}>
          <button className="login-btn" type="submit" disabled={loading}>{loading ? 'Enviando...' : 'Criar Freelance'}</button>
        </div>
        {msg && <div style={{ marginTop: 10 }}>{msg}</div>}
      </form>
    </div>
  );
}
