# taehoonkwon.com

Personal archive and blog built with Astro and Vite.

## Features

- **Static delivery**: Content Collections generate pages at build time for GitHub Pages.
- **Performance**: Local fonts, image optimization, and minimal client JavaScript.
- **Modern Styling**: Tailwind CSS v4 with custom theme support.
- **Publishing**: RSS, Sitemap, metadata, and Google Analytics 4.

## Getting Started

### Prerequisites

- Node.js 26.x
- [pnpm](https://pnpm.io/)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Build

```bash
pnpm build
```

### Preview

```bash
pnpm preview
```

## GitHub Pages

- The workflow in `.github/workflows/deploy.yml` builds and deploys `main` to GitHub Pages.
- Set the Pages source to **GitHub Actions** in the repository settings.
- Set `taehoonkwon.com` as the custom domain under **Settings > Pages**. GitHub Actions deployments do not use a `CNAME` file for this setting.
- `src/pages/404.astro` redirects legacy `/en/*`, `/ko/*`, and `/set-language` URLs in the browser. Scuba URLs use the 404 response. The former Writing and Products indexes use static redirect documents. See [the scuba migration plan](backups/scuba/README.md) before deployment.
- After deployment, check `/`, `/letters`, `/about`, `/rss.xml`, and `/sitemap.xml`.
