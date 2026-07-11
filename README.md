# Memory Academy — GitHub Pages Site

Static Vite + React + React Router build of the Memory Academy website, ready to deploy to GitHub Pages.

## Quick start

```bash
npm install
npm run dev       # local dev at http://localhost:5173/Website-Refresh-Project/
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Deploy to GitHub Pages

1. **Create the repository** on GitHub named exactly `Website-Refresh-Project` under your account (`srinimogu`).
   Final URL will be `https://srinimogu.github.io/Website-Refresh-Project/`.
2. **Push the code:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/srinimogu/Website-Refresh-Project.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:** GitHub → repository → **Settings → Pages** → *Source*: **GitHub Actions**.
4. The first push triggers `.github/workflows/deploy.yml`, which builds the site and publishes `dist/` to Pages. Watch the run in the **Actions** tab. When it finishes, the site is live.

### Using a different repository name

Update `base` in `vite.config.ts` to match your repo:

```ts
// vite.config.ts
base: "/<your-repo-name>/",
```

If you use a user/organization site (`<user>.github.io` with no subpath), set `base: "/"`.

## What's included

- **React Router** for client-side routing across 8 pages.
- **Tailwind CSS v4** via `@tailwindcss/vite` with the full design system (Sora + Manrope, warm palette).
- **SEO metadata** applied per page via a lightweight `useSeo()` hook.
- **SPA 404 fallback** (`public/404.html` + `index.html` redirect script) so deep links like `/courses/abacus` work when refreshed or shared.
- **`.nojekyll`** so GitHub Pages serves the site as-is.
- **GitHub Actions workflow** (`.github/workflows/deploy.yml`) — build once, deploy via `actions/deploy-pages@v4`.

## Project structure

```text
.
├── .github/workflows/deploy.yml
├── public/
│   ├── favicon.png
│   ├── 404.html            SPA redirect
│   └── .nojekyll
├── src/
│   ├── assets/             hero, champions, summer-camp, logo images
│   ├── components/site/    Header, Footer, Layout
│   ├── lib/site-data.ts    content: programs, champions, testimonials
│   ├── pages/              Home, About, Courses, CourseDetail,
│   │                       Champions, Events, Gallery, Contact, NotFound
│   ├── App.tsx             routes
│   ├── main.tsx            entry
│   ├── seo.ts              document title + meta helper
│   └── styles.css          Tailwind + design tokens
├── index.html
├── vite.config.ts          base path configuration
├── tsconfig.json
└── package.json
```

## Assumptions & limitations

- **No SSR.** Per-page `<meta>` tags are set at runtime via JavaScript. Google renders JS and will pick them up; non-JS crawlers only see the base tags in `index.html`.
- **Contact form is UI-only** — it opens the visitor's mail client via `mailto:`. GitHub Pages is static-only and cannot receive form submissions on its own.
- **Client-side routing on GitHub Pages** relies on the `spa-github-pages` trick (a redirect from `404.html`). This is transparent to visitors but produces one extra redirect on hard-refresh of a deep link.
- **No backend / auth / database.** Any future dynamic features would need an external service.
- **Node 20+** required to build (matches the workflow).
