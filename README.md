# Hastings Patrick Msokera — Portfolio

A responsive React + Vite portfolio for Hastings Patrick Msokera, built from his professional CV.

## What's improved

- **Portfolio:** responsive Swiper carousel (1 card on small screens, 2 on tablets, 3 on desktop), pagination, autoplay, pause-on-hover and project hover effects.
- **Qualification:** interactive Education / Experience tabs with a responsive timeline.
- **Services:** responsive service cards with hover interactions and accessible detail modals. Close with the close button, backdrop, or Escape key.
- **Motion:** scroll-triggered reveal transitions and staggered card entrances, plus reduced-motion support for accessibility.
- **Responsive layout:** mobile, tablet and desktop breakpoints, including a single-column mobile timeline and service layout.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

Create a production build with:

```bash
npm run build
npm run preview
```

## Personalise the content

- Edit `src/data/portfolioData.js` for profile text, skills, services, education, experience and project cards.
- Replace `src/assets/me.webp` with an optimised WebP profile photo if needed.
- The CV is available at `public/Hastingss Patrick Msokera CV.pdf`.
- Update social profile URLs in `src/data/portfolioData.js`.
- Configure EmailJS using the variables in `.env.example` if you want the contact form to send messages directly.

## Quality checks

```bash
npm run lint
npm test
npm run build
```
