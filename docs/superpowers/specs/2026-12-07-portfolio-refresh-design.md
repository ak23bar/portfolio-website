# Design Spec — Portfolio Homepage Refresh (Approach 1)

**Status:** prototyping  
**Surface:** `akaman.dev/` only (`/matrix/` frozen)  
**Inspiration energy:** [adidesign.org](https://adidesign.org/) — work-first, interactive, not a résumé dump  
**Stack constraint:** keep static HTML/CSS/JS (`index.html`, `pro.css`, `pro.js`)

---

## Goals

1. First impression feels like a **proof-of-work portfolio**, not a resume HTML mirror.
2. Good enough to ship live for 2027 full-time applications (Approach 1).
3. Approach 2 (full interactive rebuild) is a later side build if Approach 1 lands.

## Page job (30s scan)

1. Who + what you build (hero with real headshot)
2. 3 featured systems (SAGE, chess/ML, PocketFilter)
3. Where applied (AHEAD, LinkedIn eval, UIC)
4. Presence beyond the CV (speaking, Global Shapers, credentials)
5. Contact / resume CTA

## Content inventory

### On homepage

| Block | Content |
|---|---|
| Hero | Headshot (`assets/files/akbar-headshot.png`), name, rotating identity, thesis, AHEAD line, primary CTAs |
| Topology | Keep as secondary systems signature under/near headshot |
| Selected work | SAGE (lead), Chess/ML research, PocketFilter — expandable case cards |
| Experience | AHEAD Skills Marketplace, LinkedIn eval/safety, UIC research + teaching |
| Presence | UIC × AHEAD/Claude panel (organizer + speaker); Global Shapers / Youth Tech Assembly; key Anthropic/Google/AWS creds |
| Skills | Compact competency rows + featured credentials |
| Contact | Email, GitHub, LinkedIn, resume |
| Resume PDF | `/assets/files/Akbar_Resume.pdf` (factual authority) |

### Off homepage (LinkedIn / resume / matrix archive)

- Full role chronology, private tutoring stack, older internships
- Full certification list (matrix credentials archive link)
- Long LinkedIn posts (link out; don’t paste essays)

## Layout + interaction

- Dark editorial DNA retained (`--bg`, `--accent #7ee787`, Fira Code mono accents)
- Headshot in hero visual column (professional; Neo image stays matrix-only)
- Work cards: hover lift + keyboard-expandable detail
- Presence strip: scannable rows/chips
- Motion: existing enter/reveal + card transitions; honor `prefers-reduced-motion`
- No React rewrite in this pass

## Out of scope

- Matrix redesign
- Approach 2 app rebuild
- Photographing new project case-study imagery (can add later)
