import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/login.css'; // reaproveita estilos do login
import { createUser } from '../services/user';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    if (!name || !email || !senha) {
      setMsg('Preencha nome, e‑mail e senha.');
      return;
    }
    setLoading(true);
    try {
      await createUser(name, email, senha);
      // redireciona para login após cadastro
      history.push('/');
    } catch (err) {
      const serverMsg = err?.response?.data?.error || err?.response?.data || err.message;
      setMsg(`Erro: ${serverMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-stack">
        <h1 className="project-title">Turma do Bairro</h1>
        <img className="project-logo" src="/assets/logo.png" alt="Logo Turma do Bairro" />
        <div className="login-card">
          <h2 className="login-title">Cadastre-se</h2>
          <form onSubmit={submit} className="login-form">
            <label>Nome</label>
            <input className="input-text" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Seu nome completo" />
            <label>Seu e-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@exemplo.com" />
            <label>Sua senha</label>
            <input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder="••••••" />
            {msg && <div className="login-msg">{msg}</div>}
            <button type="submit" className="login-btn" disabled={loading}>{loading ? 'Enviando...' : 'Criar conta'}</button>
          </form>
          <div className="login-footer">
            Já tem conta? <a href="/">Entrar</a>
          </div>
        </div>
      </div>
    </div>
  );
}