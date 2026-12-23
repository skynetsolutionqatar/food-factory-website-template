# Purefield Food Factory — Homepage v2 · Story

Next.js 16 (App Router) · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis smooth scroll.

```bash
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Deploy
Every push to `main` builds the static export and publishes it to GitHub Pages (`.github/workflows/deploy.yml`).

## Structure
- `src/app/globals.css` — design-system tokens in `@theme` (colours, fonts, radii) + `.btn`, `.eyebrow`, `.year-outline`
- `src/app/layout.tsx` — Oswald / Inter / Cairo via `next/font`, Lenis wrapper
- `src/components/SmoothScroll.tsx` — Lenis on GSAP's ticker, smooth in-page anchors
- `src/components/StoryMotion.tsx` — all scroll choreography (driven by `data-*` attributes)
- `src/components/Sections.tsx` — Prologue, StoryChapter, Flavours, Finale, Footer
- `src/lib/content.ts` — images, packs, flavours, chapters
- `public/images/` — transparent pack shots, puffs, bowl and logo used by the site
- `design-assets/` — full-size original artwork (not deployed)

## Still to fill in
`[ADDRESS, QATAR]`, `[PHONE]`, `[EMAIL]`, `[@HANDLE]`, social links, and the Arabic page (`عربي` link).
The retailer logos are invented samples (`retailers` in `src/lib/content.ts`); swap in the client's real stockists.
The logo is a PNG cut out of a JPG — swap in the SVG for production.
