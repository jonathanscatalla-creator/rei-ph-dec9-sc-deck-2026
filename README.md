# REI Philippines — Steering Committee Meeting (Dec 9, 2026)

Interactive 4:3 (`1440×1080`) Bento Presentation Web App built with **Next.js (App Router) + TypeScript + Tailwind CSS**, ready for immediate Vercel deployment.

## Features
- **Locked 4:3 (`1440×1080`) Edge-to-Edge Stage:** Proportional scaling via `ResizeObserver`, `window.resize`, `orientationchange`, and multi-tick `fullscreenchange` recalculation.
- **Exact 9-Slide Sequence & Copy:** Preserves all Steering Committee copy, consortium roster, `MODAL_DATA` entries, embedded REI Philippines SVG logo (Slides 2–9), and slide-specific Speaker Notes.
- **URL Hash & Print Sync:** Shareable slide links (`#slide-1` through `#slide-9`) and `?print=1` / `P` shortcut for crisp 4:3 PDF export (`@page { size: 10in 7.5in; margin: 0; }`).
- **Keyboard Shortcuts:** `ArrowRight` / `Space` (next), `ArrowLeft` (prev), `1`–`9` (jump to slide), `N` (speaker notes), `F` (fullscreen), `P` (print/PDF), `Esc` (close modal/notes).

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
