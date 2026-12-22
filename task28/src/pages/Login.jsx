import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <section className="auth-wrapper" aria-label="Login Form">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Login</h1>

        <label className="field">
          <span>Email</span>
          <input
            type="email"
            placeholder="nikitadube22@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            placeholder="••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type="submit" className="auth-submit">
          LOGIN
        </button>
      </form>
    </section>
  );
}