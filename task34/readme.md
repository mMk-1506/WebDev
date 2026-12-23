# Task: Schema Reference

Full-stack demo using **Express.js**, **Mongoose**, and **React (Vite)** to show referencing one Mongoose schema (`Post.author`) to another (`User`).

## Live Deployment
- **Frontend (Vercel):** `https://your-app.vercel.app`
- **Backend API (Render):** `https://your-api.onrender.com`

## Project Structure
- `backend/` — Express server, Mongoose schemas (`User`, `Post`), and REST routes (`/users`, `/posts`)
- `frontend/` — React + Vite UI for creating users/posts and viewing populated post authors

## Local Setup

### 1. Backend
```bash
cd backend
cp .env.example .env
# Set MONGODB_URI in .env
npm install
npm start