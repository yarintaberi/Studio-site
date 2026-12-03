# Yarin Taberi: the website

Astro, static, Hebrew (right to left) with a full English version under `/en/`. No front-end framework and no animation
libraries: the motion is plain CSS and small scripts in `src/scripts`, so the pages can move to any host or platform.
It is built and published to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

- Every visible string is in `src/i18n.ts`, Hebrew and English side by side. A change to one language goes to the other in the same edit.
- Pages in `src/pages` (Hebrew) and `src/pages/en` (English) are thin wrappers around `src/views`.
- One markdown file per dress in `src/content/dresses`: name, order and year (shown as 01/26), photos, one English line.
- Collections are listed in `src/lines.ts` (the current one first, plus the one announced as coming soon); each dress names its collection.

Run locally: `npm ci && npm run dev`.
