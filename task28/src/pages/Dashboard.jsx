import Sidebar from '../components/Sidebar';
import { DASHBOARD_POSTS } from '../data/postsData';

export default function Dashboard() {
  return (
    <div className="content-grid">
      <section className="main-column" aria-label="Dashboard Feed">
        {DASHBOARD_POSTS.map((post) => (
          <article key={post.id} className="post-card">
            <img src={post.image} alt={post.title} className="post-hero" />
            <div className="post-body">
              <h2>{post.title}</h2>
              <p className="post-meta">{post.description}</p>
              <p className="post-excerpt">{post.excerpt}</p>
              <div className="post-footer">
                <span className="comments-meta">
                  Comments <strong>{post.comments}</strong>
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>

      <Sidebar />
    </div>
  );
}