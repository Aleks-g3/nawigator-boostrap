# D.W. Nawigator — marketing site

[![CI](https://github.com/Aleks-g3/nawigator-boostrap/actions/workflows/ci.yml/badge.svg)](https://github.com/Aleks-g3/nawigator-boostrap/actions/workflows/ci.yml)
[![Deploy](https://github.com/Aleks-g3/nawigator-boostrap/actions/workflows/deploy.yml/badge.svg)](https://github.com/Aleks-g3/nawigator-boostrap/actions/workflows/deploy.yml)

Single-page marketing site for the holiday guesthouse **D.W. Nawigator** in
Ostrowo, on the Polish Baltic coast.

**Live:** <https://aleks-g3.github.io/nawigator-boostrap/>

![Desktop preview](docs/screenshots/hero.webp)

| Tablet | Mobile |
| --- | --- |
| ![Tablet screenshot](docs/screenshots/tablet.webp) | ![Mobile screenshot](docs/screenshots/mobile.webp) |

The page presents the guesthouse (home cards), a short description, a photo
gallery split into tabs, nearby attractions, and contact details with an
interactive OpenStreetMap.

Built with **Vite + React + TypeScript**. All content is data-driven: the copy,
image paths, and links live in `src/data/site.ts`, and the components render
that data.

## Stack

| Layer       | Choice                                     |
| ----------- | ------------------------------------------ |
| Bundler     | Vite 8                                     |
| UI          | React 18 + react-bootstrap 2 + Bootstrap 5 |
| Language    | TypeScript 5 (strict)                      |
| Map         | react-leaflet 4 + Leaflet 1.9              |
| Gallery     | react-image-gallery                        |
| Tests       | Vitest 5 + Testing Library + jsdom         |
| Image build | sharp (WebP conversion + dimension manifest) |

## Getting started

Requirements: **Node.js 22.22+** (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command            | What it does                                        |
| ------------------ | --------------------------------------------------- |
| `npm run dev`      | Start the Vite dev server                           |
| `npm run build`    | Type-check and build the production bundle          |
| `npm run preview`  | Serve the production build locally                  |
| `npm run test`     | Run tests in watch mode                             |
| `npm run test:run` | Run the test suite once (CI-friendly)               |
| `npm run lint`     | Type-check only (`tsc --noEmit`)                    |
| `npm run images`   | Re-generate WebP assets and the dimension manifest  |

## Architecture

The site is organised around a single data module and thin presentational
components:

```text
src/
  data/site.ts               # typed content: contact, gallery tabs, cards, attractions, socials
  data/image-dimensions.json # intrinsic width/height for every image (generated)
  lib/paths.ts               # withBase(): prefixes asset paths with the Vite base URL
  lib/image.ts               # imageSize()/heightForWidth() from the dimension manifest
  lib/openLink.ts            # opens external links in a new tab
  components/                # Navbar, Home, HomeCards, About, Gallery, CustomTabs,
                             # MyGallery, Attractions, Contact, Map, Footer, SocialButtons
  App.tsx                    # skip link, landmarks, sections in order
  main.tsx                   # entry point
```

Each section is a `<section id="...">` with an accessible heading and an
`aria-labelledby` reference. The navbar scrolls via an `IntersectionObserver`,
turns the links into real `href="#section"` anchors, and marks the active
section with `aria-current="page"`.

## Images and performance

The original site shipped **~39 MB** of JPEG/PNG files installed through
webpack. They are now static files under `public/images/**` referenced as URL
strings — never bundled — and optimized by `npm run images`:

- converted to **WebP** (quality tuned per source type),
- resized to a maximum width of 1600 px,
- **39.2 MB → 3.0 MB on disk** (~92% smaller),
- intrinsic `width`/`height` written to `src/data/image-dimensions.json` to
  prevent layout shift,
- rendered with `loading="lazy"` and `decoding="async"` outside the first
  viewport.

A test asserts that every image referenced in `site.ts` exists on disk and has
manifest dimensions, so a missing asset fails CI instead of 404-ing in
production.

## SEO and accessibility

- descriptive `<title>`, meta description, canonical URL;
- Open Graph and Twitter Card metadata with a generated 1200×630 `og-image.jpg`;
- Schema.org `LodgingBusiness` JSON-LD (address, phone, coordinates);
- `robots.txt` and `sitemap.xml`;
- semantic `h1`/`h2` headings, `main`/`section` landmarks, a skip link,
  `aria-current` navigation state, `aria-label`s on icon buttons, and
  descriptive image `alt` text (decorative icons use `alt=""`).

## Tests

```bash
npm run test:run
```

15 tests across 4 files cover the app render, navigation, contact details,
cards, gallery tabs and photo counts, the data module, image manifest/disk
consistency, and `withBase()`. Leaflet and the image carousel are mocked in
jsdom; the real components are exercised in the browser.

## Deployment

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub
Pages with the official Pages actions. Production builds use
`base: '/nawigator-boostrap/'`; local dev uses `/`.

One-time repository setting:

1. **Settings → Pages → Build and deployment → Source → GitHub Actions**.

Deployments run on every push to `master` and can be triggered manually from
the **Actions** tab. `.github/workflows/ci.yml` runs type-check, tests, and a
production build on every push and pull request.
