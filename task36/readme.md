# Authentication with JWT

Express.js + JWT authentication backend with an in-memory user store and a React (Vite) frontend.

## Endpoints
- `POST /register` — Accepts `{ username, password }`, hashes password, stores user in memory.
- `POST /login` — Validates credentials and returns `{ token, user }`.
- `GET /protected` — Protected by `Authorization: Bearer <token>` middleware.

## Run Locally
### Backend
```bash
cd backend
npm install
cp .env.example .env
npm start