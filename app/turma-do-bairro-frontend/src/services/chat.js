import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function getChats(userId) {
  const resp = await axios.get(`${API_BASE}/chats`, { params: { user_id: userId } });
  return resp.data;
}

export async function getExistingChat(user1_id, user2_id) {
  const resp = await axios.get(`${API_BASE}/chats/existing`, { params: { user1_id, user2_id } });
  return resp.data;
}

export async function getMessages(chatId) {
  const resp = await axios.get(`${API_BASE}/chats/messages`, { params: { chat_id: chatId } });
  return resp.data;
}

// Note: backend currently exposes only GET endpoints for chats/messages.
// Sending messages or creating chats requires backend POST endpoints.
