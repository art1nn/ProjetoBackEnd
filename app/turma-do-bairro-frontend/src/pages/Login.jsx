import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/login.css';
import { loginRequest } from '../services/auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [lembrar, setLembrar] = useState(false);
  const [msg, setMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState(''); // nova mensagem de erro do servidor
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErrorMsg('');
    if (!email || !senha) {
      setMsg('Preencha e‑mail e senha.');
      return;
    }
    setLoading(true);
    try {
      const data = await loginRequest(email, senha);
      const token = data?.token || data?.access_token;
      if (token) {
        localStorage.setItem('auth_token', token);
        if (lembrar) localStorage.setItem('auth_remember', '1');
      }
      // GUARDA o objeto user retornado pela API (se houver)
      if (data?.user) {
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        // se API não retornar user, mas retornar campos no root, tenta salvar
        const possibleUser = data?.user || (data?.id ? { id: data.id, email: data.email, name: data.name } : null);
        if (possibleUser) localStorage.setItem('user', JSON.stringify(possibleUser));
      }
      history.push('/home');
    } catch (err) {
      const status = err?.response?.status;
      const respData = err?.response?.data;
      let serverMsg = '';

      if (respData) {
        if (typeof respData === 'string') {
          serverMsg = respData;
        } else {
          serverMsg = respData.error || respData.message || JSON.stringify(respData);
        }
      } else {
        serverMsg = err.message;
      }

      if (status === 400) {
        // usa a mensagem exata do backend quando disponível
        setErrorMsg(serverMsg || 'E-mail ou senha incorretos. Verifique e tente novamente.');
      } else {
        setErrorMsg(`Erro: ${serverMsg}`);
      }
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
          <h2 className="login-title">Login</h2>

          {errorMsg && <div className="login-error-box">{errorMsg}</div>}

          <form onSubmit={submit} className="login-form">
            <label>Seu e-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder=" " />
            <label>Sua senha</label>
            <input type="password" value={senha} onChange={e => setSenha(e.target.value)} placeholder=" " />
            <div className="login-row">
              <label className="checkbox">
                <input type="checkbox" checked={lembrar} onChange={e => setLembrar(e.target.checked)} /> Manter-me logado
              </label>
            </div>
            {msg && <div className="login-msg">{msg}</div>}
            <button type="submit" className="login-btn" disabled={loading}>{loading ? 'Entrando...' : 'Logar'}</button>
          </form>
          <div className="login-footer">
            Ainda não tem conta? <a href="/register">Cadastre-se</a>
          </div>
        </div>
      </div>
    </div>
  );
}