import { POPULAR_POSTS, TAGS } from '../data/postsData';

export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Sidebar">
      <section className="sidebar-card">
        <img
          src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80"
          alt="My Name profile"
          className="profile-img"
        />
        <div className="sidebar-body">
          <h2>My Name</h2>
          <p>
            Just me, myself and I, exploring the universe of uknownment. I have a
            heart of love and an interest of lorem ipsum and mauris neque quam
            blog. I want to share my world with you.
          </p>
        </div>
      </section>

      <section className="sidebar-card">
        <div className="sidebar-heading">Popular Posts</div>
        <ul className="popular-list">
          {POPULAR_POSTS.map((post) => (
            <li key={post.id} className="popular-item">
              <img src={post.thumb} alt={post.title} />
              <div>
                <p className="popular-title">{post.title}</p>
                <p className="popular-sub">{post.subtitle}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sidebar-card">
        <div className="sidebar-heading">Tags</div>
        <div className="tags-wrap">
          {TAGS.map((tag, index) => (
            <span
              key={tag}
              className={`tag-chip ${index === 0 ? 'tag-active' : ''}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </section>
    </aside>
  );
}