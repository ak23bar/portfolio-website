# Design Spec — Approach 2 Identity-first React Portfolio

**Status:** Phase 1 experiment (not live cutover)  
**Surface:** `app/` Vite + React experiment only  
**Live `/`:** remains last-good static; `/matrix/` frozen  
**Inspiration energy:** [adidesign.org](https://adidesign.org/) stack (React + Three + motion), not a résumé dump

---

## Goals

1. Narrate **who Akbar is** and **career accomplishments** first.
2. Treat selected projects as **supporting evidence**, not the homepage spine.
3. Use a real app stack so visuals/motion are not fighting plain HTML.
4. Progressive 3D depth: Phase 1 → 2 → 3 without rewriting the content model.

## Content hierarchy

1. **Hero — person:** name, identity, one thesis, secondary portrait, one 3D signature, CTAs to accomplishments / resume / contact
2. **Accomplishments — primary proof:** AHEAD ownership, LinkedIn eval/safety, UIC research/teaching, presence, credentials
3. **Selected work — secondary:** SAGE, Chess/ML, PocketFilter as compact evidence rows
4. **Contact / resume**

Resume PDF remains factual authority. Homepage does not inflate résumé bullets into oversized case studies.

## Progressive 3D

| Phase | Scope | Status |
|---|---|---|
| 1 | One hero 3D stack-signature scene (R3F), identity-first page | This experiment |
| 2 | Distinct interactive moments for key work items | Later |
| 3 | Scroll-driven / multi-scene portfolio theater | Later |

## Stack

- Vite + React + TypeScript
- `@react-three/fiber` + `@react-three/drei` + `three`
- `framer-motion` for section enter
- Plain CSS (no Tailwind required for Phase 1)

## Isolation & deploy

- Source lives in `app/`
- Does **not** replace Cloudflare Pages root until explicit cutover approval
- QA gate: desktop + mobile layout (no zoomed overflow), reduced-motion path, build succeeds
- Future cutover: Pages build `cd app && npm run build`, publish `app/dist`, keep `matrix/` as sibling

## Out of scope (Phase 1)

- Live `/` React cutover
- Per-project 3D scenes
- Matrix redesign
- Résumé HTML mirror

## Success criteria

- Live site stays usable on the rolled-back static surface
- `app/` runs locally with identity → accomplishments → work → contact
- One credible 3D hero moment with reduced-motion fallback
- No push that overwrites production root without approval
