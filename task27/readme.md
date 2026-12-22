# ReactJS Custom Hooks — `useFetch`

A React + Vite application implementing a reusable `useFetch(url)` custom hook that returns `{ data, loading, error, refetch }`.

## Enhancement Decisions
- **Race-Condition & Cleanup Safety:** Added `AbortController` inside `useEffect` so switching endpoints or unmounting cancels stale requests before they overwrite state.
- **Explicit HTTP Error Handling:** Checked `response.ok` so 4xx/5xx responses throw a descriptive error instead of silently treating error payloads as valid data.
- **Interactive Verification UI:** Included endpoint tabs (including an intentional 404 test) and a manual `Refetch` action to verify loading, success, and error states in the browser.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install