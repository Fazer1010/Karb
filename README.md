# KARB AI — landing page

A Vite + React build of the KARB AI landing page, structured after mercury.com's
real homepage flow (hero, feature walkthrough, trust, onboarding, pricing,
capability grid, stats, trust/security, press highlight, closing CTA and
footer), but with KARB's own brand system and only real KARB facts and copy.

## Develop

```bash
npm install
npm run dev
```

## Light and dark mode

Every colour is a token in `src/tokens.css`: light at `:root`, dark under
`:root[data-mode="dark"]`. `src/theme.js` switches the mode and remembers the
visitor's choice. A first visit is light.

## Build

```bash
npm run build
```

Outputs a static build to `dist/`.

## Hosting

Every push to `main` builds the site and deploys it to
https://fazer1010.github.io/Karb/ (`.github/workflows/deploy.yml`). In the
repo's settings, Pages > Source must be "GitHub Actions". "Deploy from a
branch" serves the source files unbuilt, which shows a blank page.
