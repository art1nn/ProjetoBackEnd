import React, { useEffect, useState } from 'react';
import { getChats, getMessages } from '../services/chat';
import { getUser } from '../services/user';
import { listFreelances, createFreelance } from '../services/freelance';

export default function Chat() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [peer, setPeer] = useState(null);
  const [userFreelances, setUserFreelances] = useState([]);

  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');
  const userId = currentUser ? currentUser.id : null;

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const data = await getChats(userId);
        setChats(data || []);
      } catch (err) {
        console.error('Erro ao buscar chats', err);
      }
    })();

    // carregar freelances do usuário (para permitir acessar/editar se for proprietário)
    (async () => {
      try {
        const fl = await listFreelances({ user_id: userId });
        setUserFreelances(fl || []);
      } catch (err) {
        console.error('Erro ao buscar freelances do usuário', err);
      }
    })();
  }, [userId]);

  const openChat = async (chat) => {
    setSelectedChat(chat);
    try {
      const msgs = await getMessages(chat.id);
      setMessages(msgs || []);
      const peerId = chat.user1_id === userId ? chat.user2_id : chat.user1_id;
      const u = await getUser(peerId);
      setPeer(u || { id: peerId, name: 'Usuário' });
    } catch (err) {
      console.error('Erro ao abrir chat', err);
    }
  };

  return (
    <div style={{ display: 'flex', padding: 20, gap: 16 }}>
      <div style={{ width: 300, background: '#f7f7f7', padding: 12, borderRadius: 6 }}>
        <h3>Conversas</h3>
        {chats.length === 0 && <div style={{ color: '#666' }}>Nenhuma conversa encontrada.</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {chats.map(c => (
            <div key={c.id} onClick={() => openChat(c)} style={{ padding: 8, background: selectedChat && selectedChat.id === c.id ? '#fff' : 'transparent', borderRadius: 6, cursor: 'pointer', border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ fontWeight: 600 }}>{c.last_message ? c.last_message.slice(0, 30) : 'Sem mensagens'}</div>
              <div style={{ fontSize: 12, color: '#666' }}>{new Date(c.last_updated).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, background: '#fff', padding: 12, borderRadius: 6, minHeight: 400 }}>
        {!selectedChat && <div style={{ color: '#666' }}>Selecione uma conversa para visualizar as mensagens.</div>}
        {selectedChat && (
          <>
            <div style={{ borderBottom: '1px solid #eee', paddingBottom: 8, marginBottom: 8 }}>
              <strong>{peer ? peer.name : 'Carregando...'}</strong>
              <div style={{ fontSize: 12, color: '#888' }}>Chat ID: {selectedChat.id}</div>
            </div>

            <div style={{ maxHeight: 380, overflow: 'auto', paddingRight: 8 }}>
              {messages.map(m => (
                <div key={m.id} style={{ marginBottom: 8, display: 'flex', justifyContent: m.sender_id === userId ? 'flex-end' : 'flex-start' }}>
                  <div style={{ background: m.sender_id === userId ? '#dcf8c6' : '#f1f1f1', padding: 8, borderRadius: 6, maxWidth: '70%' }}>
                    <div style={{ fontSize: 14 }}>{m.content}</div>
                    <div style={{ fontSize: 11, color: '#666', marginTop: 6 }}>{new Date(m.timestamp).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 10 }}>
              <div style={{ color: '#999', marginBottom: 6 }}>Envio de mensagens está desabilitado — backend não expõe endpoints POST para criar chats ou mensagens.</div>
              <textarea disabled placeholder="Envio temporariamente desabilitado" style={{ width: '100%', minHeight: 80, padding: 8, borderRadius: 6 }} />
            </div>
          </>
        )}
      </div>

      <div style={{ width: 320, background: '#f7f7f7', padding: 12, borderRadius: 6 }}>
        <h4>Seus Freelances</h4>
        {userFreelances.length === 0 && <div style={{ color: '#666' }}>Você não tem freelances cadastrados.</div>}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
          {userFreelances.map(f => (
            <div key={f.id} style={{ padding: 8, background: '#fff', borderRadius: 6, border: '1px solid rgba(0,0,0,0.04)' }}>
              <div style={{ fontWeight: 700 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: '#666' }}>{f.description}</div>
              <div style={{ marginTop: 6, display: 'flex', gap: 8 }}>
                <button disabled style={{ padding: '6px 8px', borderRadius: 4 }}>Editar (backend necessário)</button>
                <button onClick={() => window.location.href = `/freelances/${f.id}`} style={{ padding: '6px 8px', borderRadius: 4 }}>Ver</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}