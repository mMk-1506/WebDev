# ReactJS Mini Project — Offline 2-Player Chess

A zero-dependency offline two-player chess application built with React and Vite.

## Features
- **Custom Rules Engine (`src/chess/engine.js`):** Validates piece movement, captures, en passant, castling, pawn promotion, king-safety filtering, check, checkmate, and stalemate without external chess libraries.
- **Standard Algebraic Notation (SAN):** Tracks moves in a paired `# | White | Black` history table (including captures, `O-O`/`O-O-O`, `+`, and `#`).
- **Turn-Based Clocks:** Independent countdown timers for White and Black that pause during the opponent's turn and support manual pause/resume.
- **UX Extras:** Legal-move dots and capture rings, last-move highlights, check highlighting, captured-pieces tray, illegal-move notices, and Undo.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install

## Live Demo
- Deployed App: https://iridescent-tanuki-61acd1.netlify.app