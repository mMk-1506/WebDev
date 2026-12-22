import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/dashboard" className="brand-mark" aria-label="Dashboard">
        <span className="brand-triangle" />
      </Link>

      <nav className="nav-center" aria-label="Primary Navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        >
          Home
        </NavLink>
      </nav>

      <div className="nav-actions">
        <NavLink
          to="/login"
          className={({ isActive }) => `nav-btn login-btn ${isActive ? 'active' : ''}`}
        >
          Login
        </NavLink>
        <NavLink
          to="/signup"
          className={({ isActive }) => `nav-btn signup-btn ${isActive ? 'active' : ''}`}
        >
          Sign Up
        </NavLink>
      </div>
    </header>
  );
}