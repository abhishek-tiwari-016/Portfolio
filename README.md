# Abhishek Tiwari — Developer Portfolio

A colorful, animated personal portfolio built with **React 19, TypeScript, Vite, Tailwind CSS v4 and Framer Motion**.

Live: https://abhishek-tiwari-016.github.io/Portfolio/

## Features

- Sections: Hero, About (with fun-facts carousel), Experience, Skills, Projects, Research & Awards, Education, Contact
- Dark/light theme: follows the OS by default, remembers your choice, no flash on load
- Active-section navbar highlight and scroll progress bar
- Respects `prefers-reduced-motion`, keyboard-friendly, skip-to-content link
- All content in one typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts)
- Five harmonious gradient "tones" in [`src/data/tones.ts`](src/data/tones.ts)

## Development

```bash
npm install
npm run dev       # http://localhost:5173/Portfolio/
npm test          # smoke tests (Vitest)
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Updating content

Edit `src/data/portfolio.ts`. To replace the resume, drop the PDF into `public/` and update `profile.resume`.

## Deployment

Pushing to `master` runs `.github/workflows/deploy.yml`, which tests, builds and publishes to GitHub Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site is built for the `/Portfolio/` sub-path. For a custom domain or root host, build with `BASE_PATH=/ npm run build`.
