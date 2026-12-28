# Soft Hour · Interior photography

A one-page portfolio site for an interior photographer: selected work, approach, services and a booking request form. It's a portfolio project; the studio is fictional.

**Live demo:** https://dgamketelaars-star.github.io/soft-hour-photography/

## What's in it

- **Photo gallery.** An editorial grid with a full-screen lightbox. It works with the keyboard (arrow keys, Esc), and focus returns to the photo you opened.
- **Booking request form.** Labelled fields, an optional shoot type, inline validation with clear error messages, focus moved to the first problem, and a confirmation state you can reset.
- **Accessible.** Skip link, semantic landmarks, one `h1`, AA colour contrast, visible focus, 44 px touch targets, descriptive alt text and support for `prefers-reduced-motion`.
- **Fast.** Compressed photos, lazy-loaded images below the fold, and no backend.

## Stack

React 18 · TypeScript · Vite · Tailwind CSS · Radix Dialog · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/soft-hour-photography/
npm run build    # production build in dist/
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`. The same code also deploys to Netlify at the site root; `vite.config.ts` picks the base path from the `NETLIFY` environment variable.

## Note

The contact form does not send messages.
