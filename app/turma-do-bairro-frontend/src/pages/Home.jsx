import React from 'react';
import { Link, useHistory } from 'react-router-dom';

export default function Home() {
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    localStorage.removeItem('auth_remember');
    history.push('/');
  };

  const boxStyle = {
    display: 'flex',
    gap: 12,
    flexWrap: 'wrap',
    marginTop: 20
  };

  const btnStyle = {
    display: 'inline-block',
    padding: '12px 20px',
    background: '#0f6c75',
    color: '#fff',
    borderRadius: 6,
    textDecoration: 'none',
    cursor: 'pointer',
    minWidth: 160,
    textAlign: 'center'
  };

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Bem-vindo à Turma do Bairro</h1>
      <p>Use os atalhos abaixo para navegar pelo sistema.</p>

      <div style={boxStyle}>
        <Link to="/chat" style={btnStyle}>Chat</Link>
        <Link to="/bairros" style={btnStyle}>Bairros</Link>
        <Link to="/freelances" style={btnStyle}>Freelances</Link>
        <Link to="/profile" style={btnStyle}>Perfil</Link>
        <button onClick={handleLogout} style={{ ...btnStyle, border: 'none' }}>Sair</button>
      </div>

      <div style={{ marginTop: 30 }}>
        <p>Backend (dev) esperado em: <a href="http://localhost:5000" target="_blank" rel="noreferrer">http://localhost:5000</a></p>
      </div>
    </div>
  );
}