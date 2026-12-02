# React Portfolio Website — Responsive & Animated Edition

A React + Vite reconstruction of the portfolio tutorial. The original tutorial video is the visual reference; this project is a reimplementation, not the creator's original source files.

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
- Replace `src/assets/tutorial-avatar.jpg` with your own profile photo and update the import in `src/App.jsx` if the filename changes.
- Add your CV as `public/cv.pdf`.
- Update social profile URLs in `SocialLinks` inside `src/App.jsx`.
- Configure EmailJS using the variables in `.env.example` if you want the contact form to send messages directly.

## Notes

The sample portfolio content is placeholder content. Replace sample education, experience, project descriptions, links and testimonials with accurate information before publishing. The project cards currently use CSS mockups as preview artwork; add real project screenshots when available.
