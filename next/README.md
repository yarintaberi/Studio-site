# next: the next version of the site

The new design (home, collection, dress pages, English version) lives here as its own Astro project.
It is built by the GitHub Pages workflow and previewed, unlinked, at `/Studio-site/v3/`.
When it is approved it replaces the site at the repository root.

- Every visible string is in `src/i18n.ts`, Hebrew and English side by side. A change to one language goes to the other in the same edit.
- Pages in `src/pages` (Hebrew) and `src/pages/en` (English) are thin wrappers around `src/views`.
- One markdown file per dress in `src/content/dresses`: name, order and year (shown as 01/26), photos, one English line.

Run locally: `cd next && npm ci && npm run dev`.
