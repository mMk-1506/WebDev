import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { FEATURED_POST } from '../data/postsData';

export default function Home() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="content-grid">
      <section className="main-column" aria-label="Featured Post">
        <article className="post-card">
          <img
            src={FEATURED_POST.image}
            alt={FEATURED_POST.title}
            className="post-hero"
          />
          <div className="post-body">
            <h1>{FEATURED_POST.title}</h1>
            <p className="post-meta">{FEATURED_POST.description}</p>
            <p className="post-excerpt">{FEATURED_POST.excerpt}</p>
            {expanded && (
              <p className="post-excerpt">
                Routing between Home, Dashboard, Login, and Sign Up is powered by
                React Router DOM without full page reloads.
              </p>
            )}
            <div className="post-footer">
              <button
                type="button"
                className="read-more-btn"
                onClick={() => setExpanded((prev) => !prev)}
              >
                {expanded ? 'SHOW LESS «' : 'READ MORE »'}
              </button>
              <span className="comments-meta">
                Comments <strong>{FEATURED_POST.comments}</strong>
              </span>
            </div>
          </div>
        </article>
      </section>

      <Sidebar />
    </div>
  );
}