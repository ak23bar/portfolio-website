# Personal HQ evolution — Phase 1 audit & Phase 2 IA

**Date:** 2026-12-07  
**Source:** Strategic handoff (owner-authored)  
**Working branch:** `preview/homepage-refresh`  
**Live site:** Cloudflare Pages from `updates` / production static tree — currently last-good static homepage (post-rollback), not the React experiment

---

## 1. Current-state audit

### Dual surfaces

| Surface | Stack | Role today |
|---|---|---|
| Root `index.html` + `assets/` | Static HTML/CSS/JS | **Live** professional front door |
| `matrix/` | Static Matrix UI | Alternate technical experience — **preserve** |
| `app/` | Vite + React + TS + R3F + GSAP | **Preview-only** Approach 2 experiment (lattice hero, accomplishments, work) |

Cloudflare Pages is configured for static deploy (no build). Cutting over to `app/` requires an explicit Pages build decision later. Until then, all HQ evolution happens in `app/` + docs; live static stays frozen unless a deliberate static patch is requested.

### What already works (preserve)

- Human-first live intro: “Hi, I’m Akbar.”
- Computing abstraction-stack / topology metaphor on live hero
- Selected work framing (SAGE, MURL chess, PocketFilter)
- Experience + presence + credentials sections (resume-shaped but usable)
- Matrix alternate interface
- SEO basics (Person JSON-LD, OG, sitemap, canonical)
- Accessibility primitives (skip link, focus, reduced-motion patterns in app)
- Lattice sculpture hero direction in `app/` (silent craft + atmosphere)

### Gaps vs personal-HQ brief

- Content is still largely **resume-seeded**
- Missing: Now page, About foundation, Impact as peer to Work, Recognition archive, Notes capacity, clear AKA Services / SAGE / Global Shapers separation
- Live hero still shows employer eyebrow (`Enterprise AI · AHEAD`) — conflicts with handoff + prior hero decision
- Experience conflates LinkedIn-labeled engagements; handoff clarifies AKA Services trainer engagement ended Dec 2026 and Frontier AI evals should not imply provider employment
- Global Shapers understated as a presence card; needs accurate **incoming / onboarding** wording
- No structured content layer (hard to maintain; blocks future SEEM-compatible outputs)
- Media: headshot + resume only in-repo; event/poster/cert assets mostly missing
- Notes/digital garden: **do not stub empty** until real writing exists

### Reference takeaways (Section 6)

- **swyx:** multidimensional identity; writing + building + community as one person
- **Karpathy:** chronological credibility; evidence over slogans
- **Maggie:** intellectual identity; garden only when content warrants
- **Steph / Mitchell:** restraint, authenticity, life outside work without trophy walls
- **Sivers Now:** short, dated, maintainable current focus

Combined direction for Akbar: swyx breadth + Karpathy clarity + Now temporality + Maggies curiosity *later* + Mitchell restraint — still distinctly Akaman (systems craft, Matrix as experimental channel).

---

## 2. Architecture decision (next slice)

### Brand narrative (homepage)

Anchor: **AI & Systems Engineer** inside a broader person who engineers, researches, builds independently, teaches, and engages community.

Intro direction (refine in copy, not slogan spam):

> Hi, I’m Akbar.  
> Computer engineer working across AI, infrastructure, research, and entrepreneurship — building reliable systems and connecting technology with people and organizations.

Central optional line (use sparingly): *Building systems. Exploring ideas. Connecting people.*

### Information architecture — progressive

**Now (homepage sections in `app/`):**

1. Hero (human-first + lattice)
2. Now (compact current commitments → `/now`)
3. Recognition (curated milestones)
4. Impact (Global Shapers + education + speaking)
5. Selected work & research (preserve stack metaphor where useful)
6. Contact / elsewhere

**Primary nav (preview):** About · Work · Impact · Now · Resume · Matrix  
About starts as `#about` teaser / stub page foundation — no invented autobiography.

**Deferred routes:** `/notes`, full `/research`, `/speaking` archives until content density warrants. Consolidate on homepage + `/now` first.

### Content architecture

Typed TypeScript modules under `app/src/content/`:

- `profile.ts` — identity, intro, links
- `now.ts` — current focus + lastUpdated
- `accomplishments.ts` — featured + secondary with verification fields
- `affiliations.ts` — orgs/roles with status
- `work.ts` — selected systems
- `impact.ts` — community/education/speaking summaries
- `verification-backlog.md` — unresolved claims

Public site remains static/deterministic; no live AI dependency.

### Implementation boundary

- Evolve **`app/` only** for this slice (reversible; preview)
- Do **not** auto-deploy to production
- Do **not** weaken Matrix
- Do **not** invent essays, metrics, or membership claims
- Prefer public-safe summaries for AHEAD / eval work

### Verification backlog (initial)

- Exact official title of Oct 15 UIC × AHEAD × Claude event
- Additional 3+ speaking engagements individually
- NSF AI-EDGE official program naming / format
- Global Youth Tech Assembly “120+ hubs” figure
- ArkBoosted dates/status; 700+ orgs wording
- Vision Mamba 30% baseline definition before featuring as metric
- Notable Men / judging claims — unverified
- Anthropic Community Ambassador — application only

---

## 3. Immediate build order

1. Content modules + verification backlog  
2. Homepage restructure in `app/` wired to content  
3. `/now` route  
4. Hero copy to human-first HQ narrative (keep lattice)  
5. QA preview; no live cutover  
6. Later: About narrative (owner-supplied), media assets, static cutover plan
