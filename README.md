# AniScroll Website

Source for the official AniScroll website: <https://aryannayak-real.github.io/aniscroll-website/>

The site introduces the Android app, documents what it actually does, and provides verified download information. It is a static [Astro](https://astro.build) build deployed to GitHub Pages.

## Stack

- Astro 7, static output, no client framework.
- Inter and Newsreader, self-hosted through Fontsource.
- No analytics, cookies, ads, or third-party scripts.
- One small inline script refreshes release metadata from GitHub's public API. The page renders fully from verified fallback data when JavaScript or the API is unavailable.

## Structure

```text
src/
  pages/         index, privacy, 404
  components/    Header, Footer, Icon
  layouts/       BaseLayout — metadata, Open Graph, JSON-LD
  lib/site.ts    canonical links, release fallback data, helpers
  styles/        global.css
public/
  images/        app screenshots, responsive variants, detail crop
  og-image.jpg   social sharing card (1200×630)
  ...            icons, manifest, robots.txt, sitemap.xml
.github/workflows/deploy.yml
```

## Local development

Node 22.23.4 or newer is required; the deployment workflow uses Node 24.

```bash
npm install
npm run dev
```

The project is configured for the `/aniscroll-website` base path, so the dev server URL includes it:

```text
http://localhost:4321/aniscroll-website/
```

## Build and deploy

```bash
npm run build
npm run preview
```

The static output is written to `dist/`. Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and deploys it through GitHub Pages. There is no separate manual publish step.

If a custom domain is added later, update `site` and `base` in `astro.config.mjs` and configure the domain under **Settings → Pages** in GitHub.

## Content and release data

Feature copy is checked against the app's README and CHANGELOG. Product claims, compatibility notes, and privacy statements should stay verifiable; do not add invented statistics, testimonials, screenshots, or features.

Repository, release, issue, Discord, and license links live in `src/lib/site.ts`. The download section's fallback version, date, APK sizes, and SHA-256 checksums were verified from the `v1.1.8` release published on 25 November 2026. When a newer release becomes the stable baseline, update `fallbackVersion`, `fallbackReleaseDate`, `fallbackApk`, and `fallbackAssets` in that file.

At runtime, the download section fetches the latest GitHub release and refreshes the version, date, universal APK size, checksum, download link, and asset table. The static values remain as a no-JavaScript fallback.

## Images

Screenshots in `public/images/` are real captures from the app. The `-420`, `-480`, and `-800` files are responsive variants referenced by `srcset`. `manga-detail.jpg` is a crop of the manga reader screenshot used in the Anki section. Keep new images reasonably sized and compressed, and preserve their proportions.

`public/og-image.jpg` is the social card. Keep it at 1200×630 if it is replaced.

Views that do not have a real screenshot are described in copy rather than represented with a mockup.

## Accessibility and motion

The site uses semantic landmarks, a skip link, visible focus states, descriptive alt text, and a flat colour system with checked text contrast. There are no scroll-triggered animations. The only motion is short colour and disclosure transitions, disabled through `prefers-reduced-motion`.

## License

Website code is distributed under GPL-3.0. AniScroll branding, screenshots, and app artwork remain part of the AniScroll project.
