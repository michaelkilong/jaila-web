# Jaila.Ai website

Built with [Astro](https://astro.build). A product of eimi.software.

## Editing from GitHub

| To change | Edit |
| --- | --- |
| Links, email, screenshots, menu | `src/data/site.js` |
| Release notes | Nothing here: edit `CHANGELOG.md` in the app repo |
| A page's text | `src/pages/*.astro` |
| Header, footer, waitlist | `src/components/` |
| Colours and shared styles | `src/styles/global.css` |

A new file `src/pages/faq.astro` becomes the page `/faq/`.

## Publishing

In Vercel: Add New Project, import this repository, keep the detected Astro settings, Deploy.
Every push to `main` publishes again.
