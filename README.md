# My Dream Home

A complete, production-quality luxury villa portfolio website built with **React (functional components), Bootstrap 5, and plain CSS only** — no Tailwind, no UI kits, no animation libraries, no TypeScript.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## What's new: real, reusable features (not just visuals)

- **Dark mode** — a real toggle (top right of the navbar) using Bootstrap
  5.3's native `data-bs-theme`. Persisted in `localStorage`, respects the
  visitor's OS preference on first visit, and applies before first paint
  (see the inline script in `index.html`) so there's no flash of the wrong
  theme on reload.
- **Favorites / shortlist** — a heart button on every Exterior style,
  Interior room, and Gallery photo. Saved items persist in `localStorage`
  and show up on the new `/favorites` page, with a live count badge in the
  navbar and a Bootstrap Toast confirmation on save/remove
  (`src/context/FavoritesContext.jsx`). This is the same shortlisting
  pattern real-estate, rental, and interior-design listing sites use — not
  a cosmetic add-on.
- **Home loan EMI calculator** — on the Budget page, seeded from the total
  budget above it. Drag the down payment, interest rate, and tenure and it
  recalculates the monthly payment, total interest, and principal/interest
  split live (`src/components/EMICalculator.jsx`).

## Wiring up the contact form

The Contact page works out of the box in **demo mode** — it simulates a send
so the spinner/success states have something to show, but nothing is
actually delivered anywhere.

To make it real:

1. Sign up free at [formspree.io](https://formspree.io) and create a form.
2. Copy `.env.example` to `.env`.
3. Set `VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id` in `.env`.
4. Restart `npm run dev`.

Any endpoint that accepts a JSON `POST` and returns a 2xx status works —
Formspree is just the fastest zero-backend option.

## Stack

- **React 19** (Vite, functional components only)
- **React Router** for client-side routing, with every page code-split via `React.lazy` + `Suspense`
- **Bootstrap 5** (`bootstrap` npm package — CSS + bundled JS for Navbar collapse, Dropdown, Carousel indicators/controls, etc.)
- **Plain CSS** — one stylesheet per section under `src/css/`, imported directly by the component/page that uses it
- **Google Fonts** (Fraunces + Manrope), loaded via `<link>` tags in `index.html`

## Folder structure

```
src/
  components/     Navbar, Hero, Footer, RoomCard, FeatureCard,
                  GalleryCard, ErrorBoundary, ThemeToggle, FavoriteButton,
                  ToastHost, EMICalculator
  pages/          Home, About, Exterior, Interior, LivingRoom, Kitchen,
                  Bedroom, Bathroom, Garden, Parking, Budget, Gallery,
                  Favorites, Contact, NotFound (404 catch-all)
  context/        FavoritesContext — localStorage-backed wishlist + toast state
  hooks/          useDocumentTitle (per-page <title>), useModalA11y
                  (Escape-to-close + scroll lock + focus return for the
                  hand-rolled Bootstrap modals)
  css/            One stylesheet per section (navbar.css, hero.css, about.css,
                  exterior.css, interior.css, rooms.css, gallery.css,
                  budget.css, contact.css, footer.css, home.css,
                  favorites.css, favorite-button.css, theme-toggle.css,
                  toast.css, emi-calculator.css, not-found.css,
                  responsive.css)
  assets/         images.js — central map of every image URL used on the site
  App.jsx         Route map (Navbar + Footer wrap every lazy-loaded page)
  main.jsx        React root, ErrorBoundary, FavoritesProvider, Bootstrap
                  CSS/JS imports, Router
public/
  favicon.svg     Custom brass "MDH" mark (not the default Vite icon)
  robots.txt
  sitemap.xml     Update the placeholder domain before deploying
```

## Bootstrap components used

Navbar, Dropdown, Collapse, Container/Grid, Cards, Carousel, Buttons, Button
Group, Accordion, Breadcrumb, Badge, Alerts, Modal, Pagination, Progress Bar,
Spinner, Forms, Tables, List Group.

## Accessibility & reliability

- Every page sets its own browser tab title (`useDocumentTitle`).
- All three modals (Exterior style detail, Interior room detail, Gallery
  lightbox) close on **Escape**, lock background scroll while open, and
  return focus to the trigger element on close.
- Unknown URLs render a real 404 page instead of a blank screen.
- An `ErrorBoundary` around the whole app catches render-time errors and
  shows a recovery screen instead of a blank white page.
- Each route is code-split (`React.lazy`), so the initial JS payload only
  includes what the Home page needs.

## About the images

Every photo on the site is a real, freely-licensed image served directly
from Unsplash's CDN (`images.unsplash.com/photo-<id>`), matched to what it's
depicting — kitchen islands for the Kitchen page, a fireplace living room
for the Living Room page, a garden fountain for the Garden page, and so on.
URLs live in one place, `src/assets/images.js`; swap any entry for your own
licensed photography whenever you're ready — nothing else in the codebase
needs to change.

## Notes

- The Rooms dropdown, Living Room, Kitchen, Bedroom, Bathroom, Garden and
  Parking pages are all wired up as real routes.
- Dining Area and Study Room (on the Interior page) don't have full pages in
  the requested structure, so they open a detail modal instead — same
  pattern as the six Exterior styles.
