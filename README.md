# For You — Interactive Experiences

A mobile-first, tap-driven web app featuring two beautifully animated experiences: an interactive marriage proposal and a birthday celebration. Built with TanStack Start and deployed on Netlify.

## Features

- **The Proposal** — A multi-step, tap-to-advance romantic proposal with floating petals, a ring animation that draws itself, and a "No" button that physically escapes your tap
- **Birthday Wishes** — A festive celebration with floating balloons, an interactive animated cake with candles you can blow out by tapping, confetti, and fireworks

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | TanStack Start (SSR) |
| Routing | TanStack Router v1 (file-based) |
| Frontend | React 19 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS keyframe animations |
| Fonts | Google Fonts (Playfair Display, Dancing Script, Nunito, Fredoka) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000` (or via Netlify CLI at port 8888).

### With Netlify CLI (recommended)

```bash
netlify dev
```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page — choose between proposal and birthday |
| `/proposal` | 7-step tap-based proposal experience |
| `/birthday` | 6-step tap-based birthday celebration |
