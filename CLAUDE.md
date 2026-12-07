# CLAUDE.md

Guidance for agents working in this repo.

## Deploy truth

- Live site is the **React HQ**, not the old static professional page.
- GitHub Pages publishes the **`updates`** branch. Always push shipping commits to both `main` and `updates`, then verify `origin/updates` matches `origin/main`.
- Built SPA assets live in `/build/`. Boot shell is root `index.html` (mirrored in `hq/`).
- `/matrix/` is the preserved Matrix portfolio; leave it alone unless explicitly asked.

## Commands

```bash
cd app && npm install && npm run dev
cd app && npm run build
# then sync dist → repo root for Pages:
rm -rf build && cp -a app/dist/build build
cp app/dist/index.html index.html
cp index.html hq/index.html
```

There is no meaningful root test suite. Verify in the browser (desktop + narrow mobile): header Bit, hero desk, arcade sit-only, `/now`, resume link, no horizontal overflow.

## Architecture

| Area | Path |
|---|---|
| App source | `app/src/` |
| Profile / links copy | `app/src/content/profile.ts` |
| Header Bit (scroll rail) | `app/src/components/TopBarRunner.tsx` |
| Mobile scroll buddy | `app/src/components/AgentBuddy.tsx` |
| Desk + arcade | `app/src/components/Hero.tsx` + arcade games under components |
| Styles | `app/src/App.css`, `app/src/index.css` |
| Claim backlog | `docs/superpowers/specs/2026-12-07-verification-backlog.md` |
| Static emergency backup | `index.pro-static.backup.html` |

Content edits: change `app/src`, rebuild, sync `build/` + boot HTML, push `main` and `updates`.

## Traps

- Pushing only `main` does **not** update the live site.
- `python3 -m http.server` can 200 a directory listing; assert on content (`akbar@akaman`, `/build/` script tags).
- Do not reintroduce em dashes in public copy.
- Arcade is sit-only; fullscreen canvas row must stay `1fr` or the stage goes empty.
