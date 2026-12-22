# Task 27 — React Router DOM

A React + Vite application implementing client-side routing with `react-router-dom` across four views: **Home** (`/`), **Dashboard** (`/dashboard`), **Login** (`/login`), and **Sign Up** (`/signup`).

## Enhancement Decisions
- **Shared Layout Shell:** Extracted `Navbar` and `Footer` into `App.jsx` so navigation and branding remain consistent across routes while swapping only the active view inside `<Routes>`.
- **Active Route Feedback:** Used `NavLink` for header navigation and a catch-all `<Route path="*" element={<Navigate to="/" replace />} />` fallback for unknown paths.
- **Auth Flow Navigation:** Wired Login and Sign Up form submissions to navigate to `/dashboard`, and linked the footer CTA to `/signup`.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install