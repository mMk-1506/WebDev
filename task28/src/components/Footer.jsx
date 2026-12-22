import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <p>© 2024 UpSkill Media. All rights reserved.</p>
      <Link to="/signup" className="footer-cta">
        Register for Free
      </Link>
    </footer>
  );
}