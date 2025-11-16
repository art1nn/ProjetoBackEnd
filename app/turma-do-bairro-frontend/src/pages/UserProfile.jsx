import React, { useEffect, useState } from 'react';
import { getUser } from '../services/user';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
          setError('Usuário não autenticado. Faça login primeiro.');
          setLoading(false);
          return;
        }
        const parsed = JSON.parse(storedUser);
        const userData = await getUser(parsed.id);
        setUser(userData);
      } catch (err) {
        setError(err.message || 'Erro ao carregar perfil');
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, []);

  const profileStyle = {
    maxWidth: 600,
    margin: '0 auto',
    padding: 20,
    fontFamily: 'Arial, sans-serif'
  };

  const cardStyle = {
    background: '#fff',
    borderRadius: 8,
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
    padding: 24,
    marginTop: 20
  };

  const photoStyle = {
    width: 120,
    height: 120,
    borderRadius: '50%',
    background: '#e0e0e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 48,
    margin: '0 auto',
    color: '#999'
  };

  const infoRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    paddingBottom: 12,
    borderBottom: '1px solid #eee',
    marginBottom: 12
  };

  const labelStyle = {
    fontWeight: 600,
    color: '#0f6c75'
  };

  const valueStyle = {
    color: '#333'
  };

  if (loading) {
    return <div style={profileStyle}><h2>Carregando...</h2></div>;
  }

  if (error) {
    return <div style={profileStyle}><h2>Erro</h2><p>{error}</p></div>;
  }

  return (
    <div style={profileStyle}>
      <h1>Meu Perfil</h1>
      <div style={cardStyle}>
        <div style={photoStyle}>👤</div>
        <div style={{ marginTop: 20 }}>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Nome</span>
            <span style={valueStyle}>{user?.name || '-'}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>E-mail</span>
            <span style={valueStyle}>{user?.email || '-'}</span>
          </div>
          <div style={infoRowStyle}>
            <span style={labelStyle}>Bairro</span>
            <span style={valueStyle}>{user?.bairro || '-'}</span>
          </div>
          <div style={{ ...infoRowStyle, borderBottom: 'none', marginBottom: 0 }}>
            <span style={labelStyle}>ID</span>
            <span style={valueStyle}>{user?.id || '-'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
