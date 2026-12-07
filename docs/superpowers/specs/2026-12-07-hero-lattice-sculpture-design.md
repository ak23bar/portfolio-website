# Hero lattice sculpture — design

**Date:** 2026-12-07  
**Scope:** Hero section only (Approach 2 React app under `app/`)  
**Status:** Approved in conversation; awaiting written-spec review before implementation plan

## Intent

Rebuild the hero so the 3D speaks for itself. The scene is a mix of **craft/systems** and **atmosphere**. AI is context for the person's work, not a literal diagram on screen — no agentic-flow visualization, no labeled modules, no “orchestrator console” captions.

## Copy (left column)

Keep:

- Portrait
- Brand name: Akbar Aman
- Identity line: Computer Engineer / AI & Systems
- Thesis paragraph (agentic systems in production — words carry the AI meaning)
- CTAs: Accomplishments, Resume, Contact

Remove:

- Eyebrow `Enterprise AI · AHEAD` (no employer branding on the portfolio)
- Any hint text that explains the 3D (“Move your cursor…”) if it feels instructional; optional soft interaction is fine without teaching labels
- Figcaption listing planner / executor / policy / evaluator

## 3D (right column) — lattice sculpture

Replace the current orchestrator-console scene with a silent geometric sculpture:

- Nested wireframe and/or solid frames (interlocking cubes or hexagonal lattice)
- One soft emissive core (subtle, not a neon toy)
- Slow idle rotation
- Pointer parallax / tilt
- Light particle dust for atmosphere
- Craft lighting + soft contact shadow
- **Zero text in the 3D scene** (no Drei `Text` labels)

Reduced motion:

- Static pose
- No float / pulse / particle drift
- Still render the sculpture so the layout does not collapse

## Page atmosphere

Add a low-amplitude background motion behind the page (CSS grid drift or soft gradient breathe). Must not compete with copy readability or overwhelm mobile.

## Explicit non-goals (this pass)

- Accomplishments content rewrite (user will supply copy later; may strip employer kickers in a later section pass)
- Selected work changes
- Live cutover of `akaman.dev`
- Scroll-theater / pinned full-page 3D (can come later)

## Success criteria

- Viewer understands “crafted systems / atmosphere” without reading labels on the canvas
- Hero introduces the person first; 3D supports presence, does not require a legend
- Desktop + mobile: no horizontal overflow; reduced-motion path works
- Preview-only until a later cutover decision

## Technical notes

- Stay in existing Vite + React + TS + R3F + Drei + GSAP stack under `app/`
- Replace `OrchestratorConsole` (or equivalent) with a new lattice component; remove label/cable module machinery
- Keep lazy-loaded canvas pattern and performance caps (`dpr` limit, simple geometry)
