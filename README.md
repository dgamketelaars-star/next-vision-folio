# Soft Hour · Interior photography

A one-page portfolio site for an interior photographer: selected work, approach, services and a booking request.

> **Demo website.** Soft Hour is a fictional studio. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/soft-hour-photography/)**

<p align="center"><img src="docs/preview.jpg" alt="The photography portfolio on desktop and phone, with a sunlit living room as the hero image" width="860"></p>

## The brief

For a photographer the work is the pitch. The site had to step back and let the photos lead, while still making it obvious what the studio offers and how to book a shoot.

## UX decisions

- **The work leads, the interface recedes.** A full-bleed hero photo and an editorial gallery, with quiet navigation and minimal decoration.
- **One clear next step.** Every section ends near the same action, booking a shoot, so the path from looking to asking is short.
- **Lightbox that respects focus.** Opening a photo enlarges it full-screen; closing it returns you to the photo you opened, with mouse or keyboard.
- **A form that asks only what's needed.** Name, email, an optional shoot type and a message, with errors shown next to the field and focus moved to the first problem.

## What's in it

- **Photo gallery:** editorial grid with a full-screen lightbox (arrow keys, Esc).
- **Services and approach:** short, scannable lists instead of marketing copy.
- **Booking request form:** inline validation and a confirmation you can reset.
- **Fast:** compressed photos, lazy-loaded images below the fold, no backend.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** 15 end-to-end checks in [`e2e/`](e2e/) run the production build in a real browser with Playwright, on desktop and phone widths. They cover the portfolio lightbox (arrow keys, Esc, focus return), enquiry form validation and reset, the phone menu and reduced motion, along with keyboard focus, touch target size, horizontal overflow and console errors.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/soft-hour-photography/
npm run build    # production build in dist/
```

To run the end-to-end tests:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e                  # starts a preview server and runs the checks
npm run test:e2e -- <url>         # or test a deployed copy, e.g. the live demo
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.
