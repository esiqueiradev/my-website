# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Next.js version

This project uses **Next.js 16** and **React 19**, which have breaking changes from earlier versions. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

## Commands

```bash
npm run dev       # start dev server
npm run build     # production build
npm run lint      # check with Biome
npm run format    # auto-format with Biome
npx tsc --noEmit  # type-check without emitting
```

No test suite exists in this project.

## Linter & formatter

This project uses **Biome** (not ESLint or Prettier). Run `npm run lint` to check and `npm run format` to fix formatting. Do not introduce ESLint or Prettier config.

## Architecture

Single-page portfolio site. All content renders on one scrollable page — there is no client-side routing. Navigation uses anchor links (`#home`, `#about`, etc.).

**Page structure** (`src/app/page.tsx`): imports one component per section and wraps each in `SectionWrapper`, which handles scroll-triggered fade-in via `IntersectionObserver`.

**Sections** (`src/app/components/`): each section is a self-contained component. Static content (job history, projects, skills) lives as typed arrays at the top of the component file — there is no external CMS or API. The only shared data file is `skillsData.ts`, which also exports the `Skill` and `Category` types consumed by `SkillBadge`.

**Theming**: dark mode is handled entirely via CSS custom properties (`--background`, `--foreground`) in `globals.css` using `prefers-color-scheme`. Tailwind classes reference these via `bg-background`, `text-foreground`, and opacity variants like `text-foreground/50`. This is **Tailwind v4** syntax — `@theme inline` in `globals.css` wires up the CSS variables.

**`'use client'` boundary**: `NavMenu`, `SectionWrapper`, `SkillsSection`, and `SkillBadge` are client components. Section content components (About, Experience, etc.) are server components by default.

**Icons**: `react-icons` v5 is used in `skillsData.ts`. Before adding a new icon, verify it exists in the installed version — icon names changed between major versions.
