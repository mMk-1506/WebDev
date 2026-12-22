# ReactJS Props — Reusable Gradient Border Cards

A React + Vite application that renders a reusable `Card` component from an array of objects passed via props, styled with per-card gradient borders on a dark gallery layout.

## Enhancement Decisions
- **Component & Data Separation:** Extracted card content into `src/data/cardsData.js` and presentation into `src/components/Card.jsx` so any array of card objects can be rendered without duplicating markup.
- **CSS Custom Property Gradient Borders:** Used a 2px outer wrapper with `linear-gradient` and `--border-start` / `--border-end` CSS variables passed from props, giving crisp gradient borders without extra SVG markup.
- **Hover Feedback:** Added a subtle lift and warm gold border transition on hover to match the reference interaction while preserving readability.
- **Responsive Grid:** Configured a 3-column desktop grid that collapses cleanly to 2 columns on tablets and 1 column on mobile.

## Setup & Run
1. Install dependencies:
   ```bash
   npm install