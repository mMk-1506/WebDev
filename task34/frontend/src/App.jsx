import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  const [userForm, setUserForm] = useState({ name: "", email: "" });
  const [postForm, setPostForm] = useState({ title: "", content: "", authorId: "" });

  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchUsers() {
    const res = await fetch(`${API_URL}/users`);
    if (!res.ok) throw new Error("Could not load users");
    const data = await res.json();
    setUsers(data);
    if (data.length > 0 && !postForm.authorId) {
      setPostForm((prev) => ({ ...prev, authorId: data[0]._id }));
    }
  }

  async function fetchPosts() {
    const res = await fetch(`${API_URL}/posts`);
    if (!res.ok) throw new Error("Could not load posts");
    const data = await res.json();
    setPosts(data);
  }

  async function loadAll() {
    try {
      setErrorMessage("");
      await Promise.all([fetchUsers(), fetchPosts()]);
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleUserSubmit(e) {
    e.preventDefault();
    setStatusMessage("");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create user");

      setUserForm({ name: "", email: "" });
      setStatusMessage(`Created user: ${data.name}`);
      await fetchUsers();
      setPostForm((prev) => ({ ...prev, authorId: data._id }));
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  async function handlePostSubmit(e) {
    e.preventDefault();
    setStatusMessage("");
    setErrorMessage("");

    try {
      const res = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(postForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to create post");

      setPostForm((prev) => ({ ...prev, title: "", content: "" }));
      setStatusMessage(`Published post: "${data.title}"`);
      await fetchPosts();
    } catch (err) {
      setErrorMessage(err.message);
    }
  }

  return (
    <main style={{ maxWidth: 880, margin: "2rem auto", fontFamily: "system-ui, sans-serif", padding: "0 1rem" }}>
      <h1>Mongoose Schema Reference Demo</h1>
      <p style={{ color: "#555" }}>
        Create users and posts linked via <code>ObjectId</code> reference, then view populated post authors.
      </p>

      {statusMessage && (
        <div style={{ padding: "0.75rem", background: "#e8f7ee", border: "1px solid #8fd1a8", marginBottom: "1rem" }}>
          {statusMessage}
        </div>
      )}
      {errorMessage && (
        <div style={{ padding: "0.75rem", background: "#fdecec", border: "1px solid #f09a9a", marginBottom: "1rem" }}>
          {errorMessage}
        </div>
      )}

      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
        <form onSubmit={handleUserSubmit} style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: 8 }}>
          <h2>1. Add User</h2>
          <label style={{ display: "block", marginBottom: "0.75rem" }}>
            Name
            <input
              type="text"
              required
              value={userForm.name}
              onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
              style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: 4 }}
            />
          </label>
          <label style={{ display: "block", marginBottom: "0.75rem" }}>
            Email
            <input
              type="email"
              required
              value={userForm.email}
              onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: 4 }}
            />
          </label>
          <button type="submit" style={{ padding: "0.55rem 1rem", cursor: "pointer" }}>
            Create User
          </button>
        </form>

        <form onSubmit={handlePostSubmit} style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: 8 }}>
          <h2>2. Add Post</h2>
          <label style={{ display: "block", marginBottom: "0.75rem" }}>
            Author
            <select
              required
              value={postForm.authorId}
              onChange={(e) => setPostForm({ ...postForm, authorId: e.target.value })}
              style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: 4 }}
            >
              <option value="" disabled>
                {users.length ? "Select a user" : "Create a user first"}
              </option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: "block", marginBottom: "0.75rem" }}>
            Title
            <input
              type="text"
              required
              value={postForm.title}
              onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
              style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: 4 }}
            />
          </label>
          <label style={{ display: "block", marginBottom: "0.75rem" }}>
            Content
            <textarea
              rows={3}
              required
              value={postForm.content}
              onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
              style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: 4 }}
            />
          </label>
          <button type="submit" disabled={users.length === 0} style={{ padding: "0.55rem 1rem", cursor: "pointer" }}>
            Publish Post
          </button>
        </form>
      </section>

      <section style={{ marginTop: "2rem" }}>
        <h2>Posts (Populated with User Info)</h2>
        {posts.length === 0 ? (
          <p style={{ color: "#666" }}>No posts yet.</p>
        ) : (
          <div style={{ display: "grid", gap: "1rem" }}>
            {posts.map((post) => (
              <article key={post._id} style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: 8 }}>
                <h3 style={{ margin: "0 0 0.35rem" }}>{post.title}</h3>
                <p style={{ margin: "0 0 0.5rem" }}>{post.content}</p>
                <small style={{ color: "#555" }}>
                  By <strong>{post.author?.name || "Unknown"}</strong> ({post.author?.email || "N/A"})
                </small>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}