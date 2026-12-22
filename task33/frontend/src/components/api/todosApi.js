import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

export async function fetchTodos({ filter = 'all', search = '' } = {}) {
  const params = {};
  if (filter === 'completed') params.completed = 'true';
  if (filter === 'active') params.completed = 'false';
  if (search.trim()) params.search = search.trim();

  const { data } = await api.get('/todos', { params });
  return data.items ?? [];
}

export async function createTodo(payload) {
  const { data } = await api.post('/todos', payload);
  return data;
}

export async function updateTodo(id, payload) {
  const { data } = await api.patch(`/todos/${id}`, payload);
  return data;
}

export async function deleteTodo(id) {
  await api.delete(`/todos/${id}`);
}