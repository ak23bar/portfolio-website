# Desk Arcade Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Sit-at-desk opens a lazy arcade overlay with one endless runner; shell ready for more games.

**Architecture:** `DeskArcade` overlay in `Hero` when `seated`. Catalog in `content/arcade.ts`. Runner is a tiny canvas module under `components/arcade/`.

**Tech Stack:** React 19, Vite dynamic `import()`, canvas 2D, existing hero CSS tokens.

### Task 1: Arcade catalog + Runner game

**Files:**
- Create `app/src/content/arcade.ts`
- Create `app/src/components/arcade/RunnerGame.tsx`
- Create `app/src/components/arcade/DeskArcade.tsx`
- Modify `app/src/components/Hero.tsx`
- Modify `app/src/App.css`

**Steps:**
1. Define game catalog (`runner` live, placeholders soon).
2. Implement ~endless runner canvas (jump, obstacles, score, local high score).
3. Build `DeskArcade` shell (menu + play + close).
4. Mount when `seated`; lazy-import runner; Escape steps back if not in native fullscreen conflict.
5. Style overlay to match desk theme.
6. Build, sync root `build/` + `index.html`, push main/updates.
