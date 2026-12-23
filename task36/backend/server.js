require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-in-production';

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
  })
);
app.use(express.json());

// In-memory user store required by the task specification
const users = [];

// JWT verification middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.startsWith('Bearer ')
    ? authHeader.slice(7)
    : null;

  if (!token) {
    return res.status(401).json({ error: 'Access denied. Token missing.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }
}

app.get('/', (req, res) => {
  res.json({ status: 'JWT Auth API running' });
});

// POST /register
app.post('/register', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password || !String(username).trim() || String(password).length < 4) {
    return res.status(400).json({
      error: 'Username and password (min 4 characters) are required.',
    });
  }

  const normalizedUsername = String(username).trim();
  const existingUser = users.find((u) => u.username === normalizedUsername);
  if (existingUser) {
    return res.status(409).json({ error: 'Username already exists.' });
  }

  const passwordHash = await bcrypt.hash(String(password), 10);
  const newUser = {
    id: users.length + 1,
    username: normalizedUsername,
    passwordHash,
  };
  users.push(newUser);

  return res.status(201).json({
    message: 'User registered successfully.',
    user: { id: newUser.id, username: newUser.username },
  });
});

// POST /login
app.post('/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const user = users.find((u) => u.username === String(username).trim());
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const isMatch = await bcrypt.compare(String(password), user.passwordHash);
  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  return res.status(200).json({
    message: 'Login successful.',
    token,
    user: { id: user.id, username: user.username },
  });
});

// GET /protected
app.get('/protected', authenticateToken, (req, res) => {
  return res.status(200).json({
    message: 'Access granted to protected route.',
    user: req.user,
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Auth server listening on port ${PORT}`);
});