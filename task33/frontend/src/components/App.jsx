import { useEffect, useState, useCallback } from 'react';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './api/todosApi';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const items = await fetchTodos({ filter, search });
      setTodos(items);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const created = await createTodo({
        title: title.trim(),
        description: description.trim(),
      });
      setTodos((prev) => [created, ...prev]);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create task.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(todo) {
    setError('');
    try {
      const updated = await updateTodo(todo._id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t._id === todo._id ? updated : t)));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update status.');
    }
  }

  async function handleSaveEdit(id) {
    if (!editTitle.trim()) return;
    setError('');
    try {
      const updated = await updateTodo(id, { title: editTitle.trim() });
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingId(null);
      setEditTitle('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save changes.');
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to delete task.');
    }
  }

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' }}>
      <h1>To-Do List</h1>

      <form onSubmit={handleAdd} style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          placeholder="Optional description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit" disabled={submitting}>
          {submitting ? 'Adding...' : 'Add Task'}
        </button>
      </form>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <input
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: 180 }}
        />
        {['all', 'active', 'completed'].map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            style={{ fontWeight: filter === tab ? 'bold' : 'normal' }}
          >
            {tab[0].toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {error && <p role="alert" style={{ color: 'crimson' }}>{error}</p>}
      {loading && <p>Loading tasks...</p>}

      {!loading && todos.length === 0 && <p>No tasks found.</p>}

      <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>
        {todos.map((todo) => (
          <li
            key={todo._id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid #ddd',
              padding: 10,
              borderRadius: 6,
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => handleToggle(todo)}
            />
            <div style={{ flex: 1 }}>
              {editingId === todo._id ? (
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              ) : (
                <div style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                  <strong>{todo.title}</strong>
                  {todo.description && <div style={{ fontSize: 13, opacity: 0.8 }}>{todo.description}</div>}
                </div>
              )}
            </div>
            {editingId === todo._id ? (
              <>
                <button type="button" onClick={() => handleSaveEdit(todo._id)}>Save</button>
                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setEditingId(todo._id);
                  setEditTitle(todo.title);
                }}
              >
                Edit
              </button>
            )}
            <button type="button" onClick={() => handleDelete(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}