# Desk Arcade — Design

**Date:** 2026-12-07  
**Status:** Approved (user: easiest build go)

## Goal

When a visitor sits at the desk, they can play a mini-game. Start with one title; structure as an arcade so more games can be added later.

## Behavior

- **Enter:** Sit at desk (toolbar or chair) → camera seats + arcade overlay mounts on the hero stage.
- **Play:** v1 ships one endless runner (space / tap to jump). High score in `localStorage`.
- **Exit:** Step back, Escape (when not fullscreen-exit), or close control unmounts the game.
- **Load:** Game module is lazy-loaded only after sit.

## Shell

- Title: `akbar@desk · arcade`
- Game list: Runner (live) + placeholder slots labeled “soon”
- Play surface themed to slate / sky accent
- Reduced motion: show static invite / skip animation-heavy start if needed

## Out of scope (v1)

- Painting the game onto the 3D monitor texture
- Online leaderboards / audio required
- Full suite of games (Snake, 2048, etc.) — menu only stubs

## Implementation preference

Easiest path: small self-contained canvas runner (no Chromium sprite assets) + arcade shell component wired from `Hero` when `seated`.
