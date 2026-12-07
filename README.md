# akaman.dev

Personal HQ for [Akbar Aman](https://akaman.dev): React front door, interactive desk, and a preserved Matrix surface at `/matrix/`.

## Live

- **Domain:** [akaman.dev](https://akaman.dev)
- **Host:** GitHub Pages
- **Deploy branch:** `updates` (keep it even with `main` when you ship)
- **SPA assets:** `/build/` from the Vite app

```bash
# Ship a change
cd app && npm run build
cd ..
rm -rf build && cp -a app/dist/build build
cp app/dist/index.html index.html
cp index.html hq/index.html
git add -A && git commit -m "…"
git push origin HEAD:main
git push origin HEAD:updates
```

## Local

```bash
cd app
npm install
npm run dev
```

Root static preview (after a build sync):

```bash
python3 -m http.server 8001
```

## Layout

| Path | What |
|---|---|
| `app/` | Vite + React + TypeScript + R3F source |
| `build/` | Production JS/CSS served by the site |
| `index.html` | Boot shell that loads `/build/` |
| `hq/` | Mirror of the boot shell |
| `matrix/` | Preserved Matrix portfolio |
| `Akbar_Resume.pdf` | Resume linked from the HQ |
| `docs/` | Specs, plans, verification backlog |
| `index.pro-static.backup.html` | Emergency static homepage backup |

## What’s on the HQ

- Sticky header with wordmark + nav, and a tiny Bit that points at your name, runs the rail as you scroll, then hops into a car mid-page
- Hero copy + interactive 3D desk (sit / fullscreen) with a small arcade when seated
- Work, impact, now, contact sections
- Mobile scroll-buddy Bit (quieter path)
- `/now` client route via SPA redirects

## Notes

- Prefer editing content in `app/src/` (especially `content/profile.ts`), then rebuild and sync root `build/` + `index.html`.
- Claims that still need owner proof live in `docs/superpowers/specs/2026-12-07-verification-backlog.md`.
- Do not treat root `README` history about a pure static Matrix site as current; that era is `/matrix/` only.
