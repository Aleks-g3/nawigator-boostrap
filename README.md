# D.W. Nawigator — marketing site

Single-page marketing site for the holiday guesthouse **D.W. Nawigator** in
Ostrowo. It presents the guesthouse (home cards), a short description, a photo
gallery split into tabs, nearby attractions, and contact details with an
interactive OpenStreetMap.

Built with **Vite + React + TypeScript**. All content is data-driven: the copy,
image paths, and links live in `src/data/site.ts`, and the components render
that data. There is no hard-coded text in the components.

## Stack

| Layer      | Choice                          |
| ---------- | ------------------------------- |
| Bundler    | Vite 5                          |
| UI         | React 18 + react-bootstrap 2 + Bootstrap 5 |
| Language   | TypeScript 5 (strict)           |
| Map        | react-leaflet 4 + Leaflet 1.9   |
| Gallery    | react-image-gallery             |
| Tests      | Vitest 2 + Testing Library + jsdom |

## Getting started

Requirements: Node.js 18+ (developed on Node 24).

```bash
npm install
npm run dev        # start the dev server (http://localhost:5173)
```

## Scripts

| Command            | What it does                                   |
| ------------------ | ---------------------------------------------- |
| `npm run dev`      | Start the Vite dev server                      |
| `npm run build`    | Type-check and build the production bundle     |
| `npm run preview`  | Serve the production build locally             |
| `npm run test`     | Run tests in watch mode                        |
| `npm run test:run` | Run the test suite once (CI-friendly)          |
| `npm run lint`     | Type-check only (`tsc --noEmit`)               |

## Architecture

The site is organised around a single data module and thin presentational
components:

```
src/
  data/site.ts       # typed content: contact, gallery tabs, cards, attractions, socials
  lib/paths.ts       # withBase(): prefixes asset paths with the Vite base URL
  lib/openLink.ts    # opens external links in a new tab
  components/        # Navbar, Home, HomeCards, About, Gallery, CustomTabs,
                     # MyGallery, Attractions, Contact, Map, Footer, SocialButtons
  App.tsx            # assembles the sections in order
  main.tsx           # entry point
```

Each section is an `<section id="...">` that the navbar scrolls to via an
`IntersectionObserver`. The components receive their content through typed
props (`HomeCard`, `GalleryTab`, `Attraction`, `SocialLink`, `ContactInfo`).

## Image / asset strategy

All ~40 MB of photos are served as static files from `public/images/` and
referenced as URL string paths (`/images/...`) in `src/data/site.ts` — never
imported into the bundle. This keeps the JavaScript payload small and the
images independently cacheable.

At render time `withBase()` prepends the configured Vite base URL, so the same
paths resolve in local dev (`/`) and on GitHub Pages (`/nawigator-boostrap/`).

## Tests

Tests run with Vitest + jsdom and cover:

- the full app rendering the section labels, contact details, and card titles;
- the gallery rendering one tab per category with the correct photo counts;
- the data module's structure and values.

The leaflet map and the image carousel are mocked in tests because they require
browser APIs that jsdom does not provide.

## Deploy

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site and
publishes `dist/` to GitHub Pages using the official Pages actions.

Required repository settings (set once):

1. **Settings → Pages → Source → GitHub Actions**.
2. No `gh-pages` branch or `base` path changes are needed — the production build
   already sets `base: '/nawigator-boostrap/'`.

Deployments run automatically on pushes to `master` (and can be triggered
manually from the **Actions** tab).
