# Harold Roars! — Personal Website

A full-viewport hero landing page built with React, TypeScript, Vite, Tailwind CSS, and `lucide-react`. The centerpiece is an animated character-figurine carousel featuring a transparent cutout of the site owner's photo.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

The site is configured to deploy to a **user site** at `https://sunyc2323-droid.github.io` via GitHub Actions. Publishing is a one-time setup:

1. On GitHub, create a new repository named exactly **`sunyc2323-droid.github.io`** (public, empty — no README, no .gitignore).
2. From this folder, run:

```bash
git init
git add .
git commit -m "Initial commit: Harold Roars! personal website"
git branch -M main
git remote add origin https://github.com/sunyc2323-droid/sunyc2323-droid.github.io.git
git push -u origin main
```

3. In the repo on GitHub, go to **Settings → Pages**, and under **Build and deployment → Source**, choose **GitHub Actions**.

The `.github/workflows/deploy.yml` workflow builds the site and publishes `dist/` automatically on every push to `main`. Your site will be live at `https://sunyc2323-droid.github.io`.

## Implementation

- Animated hero: `src/components/ToonhubHero.tsx`
- Hero cutout asset: `public/assets/toonhub-hero-cutout.webp`
- App entry: `src/App.tsx`
- Fonts and document head: `index.html`
- Tailwind and global styles: `tailwind.config.js`, `src/index.css`
- Deployment workflow: `.github/workflows/deploy.yml`

The hero preloads the cutout, crossfades the background color, and rotates the image roles (center, left, right, back) on the previous/next controls. A 650 ms animation lock prevents overlapping transitions. Layout and role sizing adapt below the 640 px breakpoint.

## Performance

- Hero cutout: optimized WebP (~74 KB instead of the original ~900 KB PNG).
- Fonts: Inter and Anton self-hosted as Latin-subset WOFF2 and preloaded — no third-party Google Fonts request.
- Hero image preloaded with high fetch priority, and preloaded fonts avoid layout/typography reflow.
- Total first-load transfer is roughly 218 KB (including the JS bundle and CSS).
