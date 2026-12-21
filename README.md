# rchan.dev

Personal website built with [Astro](https://astro.build). Plain static pages, no client framework.

## Where to edit things

| What | File |
|---|---|
| Home / bio / contact | `src/pages/index.astro` |
| Experience | `src/pages/experience.astro` |
| Education + awards | `src/pages/education.astro` |
| Publications | `src/pages/publications.astro` |
| Sidebar (name, role, nav, links) | `src/layouts/Layout.astro` |
| Colours, fonts, spacing, dark mode | `src/styles/global.css` |
| Profile photo | `public/images/profile.jpg` |
| Custom domain | `public/CNAME` |

Edit the text between the tags, commit, and the site rebuilds itself.

## Publishing

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push.
One-time setting: GitHub repo > Settings > Pages > Source = **GitHub Actions**.

## Run locally (optional)

```
npm install
npm run dev
```
