# Abishek Timsina | Portfolio

[![CI](https://github.com/1998Abishek1998/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/1998Abishek1998/portfolio/actions/workflows/ci.yml)
![Lighthouse Performance: 97](https://img.shields.io/badge/Performance-97-brightgreen?logo=lighthouse)
![Lighthouse Accessibility: 100](https://img.shields.io/badge/Accessibility-100-brightgreen?logo=lighthouse)
![Lighthouse Best Practices: 100](https://img.shields.io/badge/Best_Practices-100-brightgreen?logo=lighthouse)
![Lighthouse SEO: 100](https://img.shields.io/badge/SEO-100-brightgreen?logo=lighthouse)

**Live site: [abishek-timsina.vercel.app](https://abishek-timsina.vercel.app)**

[![Home page of the portfolio](docs/screenshot.webp)](https://abishek-timsina.vercel.app)

Scores are Lighthouse mobile, the median of 3 runs against a local production build on 2026-12-07.

## Highlights

- Interactive diagram of a logistics platform: select a part to see what I did there
- Command palette on `⌘K` or `Ctrl K`
- 3D planet and star field that load only when needed
- Animations that respect `prefers-reduced-motion`

## Stack

React 19, TypeScript, Vite, Tailwind CSS, Three.js (React Three Fiber), Framer Motion, EmailJS and reCAPTCHA.

## How it is organized

```text
src/
  content/      Text and data. Edit these files to change what the site says.
  sections/     One file per page section, in the order App.tsx lists them
  components/   Shared pieces, the contact form and the 3D canvases
tests/          Playwright smoke and accessibility tests
resume.html     Source of public/abishek-timsina-resume.pdf (print it to PDF)
```

- **Three.js stays out of the first load.** The stars load on first scroll, because the hero hides them until then. The planet loads as the contact section gets close.
- **3D is optional.** An error boundary keeps the page working when WebGL or a download fails.
- **The planet is small.** Meshopt and WebP textures took the model from 3 MB to 485 KB.

## Run it

Requires Node 20 or newer.

```bash
npm install
cp .env.example .env
npm run dev
```

The contact form needs these values in `.env`:

| Variable                       | Where to get it                 |
| ------------------------------ | ------------------------------- |
| `VITE_APP_EMAILJS_SERVICE_ID`  | EmailJS, Email Services         |
| `VITE_APP_EMAILJS_TEMPLATE_ID` | EmailJS, Email Templates        |
| `VITE_APP_EMAILJS_PUBLIC_KEY`  | EmailJS, Account                |
| `VITE_APP_RECAPTCHA_KEY`       | reCAPTCHA v2 checkbox, site key |

## Check it

```bash
npm run lint
npm run typecheck
npm test
npx playwright install chromium-headless-shell # once
npm run test:e2e
```

CI runs all of these plus Lighthouse on every pull request. Commits follow [Conventional Commits](https://www.conventionalcommits.org), such as `feat:`, `fix:` and `perf:`.

## Credits

The planet is based on ["Stylized planet"](https://sketchfab.com/3d-models/stylized-planet-789725db86f547fc9163b00f302c3e70) by [cmzw](https://sketchfab.com/cmzw), licensed under [CC BY 4.0](http://creativecommons.org/licenses/by/4.0/).
