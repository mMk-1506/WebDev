import { useState } from 'react';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/+$/, '');
const TOKEN_KEY = 'jwt_token';

export default function App() {
  const [registerForm, setRegisterForm] = useState({ username: '', password: '' });
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [protectedData, setProtectedData] = useState(null);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');

      setStatus({ type: 'success', message: data.message || 'Registered successfully.' });
      setRegisterForm({ username: '', password: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');

      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setLoginForm({ username: '', password: '' });
      setStatus({ type: 'success', message: `Logged in as ${data.user.username}. JWT stored.` });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleFetchProtected = async () => {
    setLoading(true);
    setStatus({ type: '', message: '' });

    const storedToken = localStorage.getItem(TOKEN_KEY);
    try {
      const res = await fetch(`${API_URL}/protected`, {
        headers: {
          Authorization: storedToken ? `Bearer ${storedToken}` : '',
        },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to access protected route');

      setProtectedData(data);
      setStatus({ type: 'success', message: 'Protected route accessed.' });
    } catch (err) {
      setProtectedData(null);
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setProtectedData(null);
    setStatus({ type: 'success', message: 'Logged out and cleared JWT.' });
  };

  return (
    <main className="container">
      <h1>JWT Authentication</h1>

      {status.message && (
        <div className={`alert ${status.type}`}>{status.message}</div>
      )}

      <section className="grid">
        <form className="card" onSubmit={handleRegister}>
          <h2>Register</h2>
          <label>
            Username
            <input
              type="text"
              required
              value={registerForm.username}
              onChange={(e) => setRegisterForm({ ...registerForm, username: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              value={registerForm.password}
              onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
            />
          </label>
          <button type="submit" disabled={loading}>Register</button>
        </form>

        <form className="card" onSubmit={handleLogin}>
          <h2>Login</h2>
          <label>
            Username
            <input
              type="text"
              required
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
            />
          </label>
          <button type="submit" disabled={loading}>Login</button>
        </form>
      </section>

      <section className="card protected-box">
        <div className="row">
          <h2>Protected Route</h2>
          <div className="actions">
            <button type="button" onClick={handleFetchProtected} disabled={loading}>
              Access /protected
            </button>
            {token && (
              <button type="button" className="secondary" onClick={handleLogout}>
                Logout
              </button>
            )}
          </div>
        </div>

        <p className="token-preview">
          <strong>Stored JWT:</strong> {token ? `${token.slice(0, 32)}...` : 'None'}
        </p>

        {protectedData && (
          <pre className="output">{JSON.stringify(protectedData, null, 2)}</pre>
        )}
      </section>
    </main>
  );
}