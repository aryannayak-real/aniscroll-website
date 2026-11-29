import { defineConfig } from 'astro/config';

// GitHub Pages project site. Change `site` and `base` if a custom domain is
// added later.
export default defineConfig({
  site: 'https://aryannayak-real.github.io',
  base: '/aniscroll-website',
  output: 'static',
  build: {
    format: 'directory',
  },
  vite: {
    // Keep media queries in their authored max-width form. The default
    // minifier rewrites them to range syntax, which older Android WebViews
    // ignore — breaking every responsive layout.
    build: {
      cssMinify: false,
    },
  },
});
