# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Context

**PGMA Platform Design** — front-end prototype for the *Programme Gouvernemental de Modernisation de l'Artisanat* (Côte d'Ivoire). It is a **design/demo SPA**, not a production app: there is no backend, all data is mocked, and authentication is client-side only. UI and business vocabulary are in **French** (e.g. *enrôlement*, *cotisations*, *rattachement*, *ventilation*).

Origin: exported from Figma Make — see `README.md` and the `figmaAssetResolver` plugin in `vite.config.ts`.

## Commands

```bash
npm i           # install
npm run dev     # Vite dev server
npm run build   # production build (vite build)
```

There are **no** `lint`, `test`, `typecheck`, or `start` scripts. Type-check manually with `npx tsc --noEmit` if needed. The user's global standards ([~/.claude/CLAUDE.md](~/.claude/CLAUDE.md)) require starting the app to validate changes (`npm run dev`) — `tsc` alone is not sufficient.

## Architecture

### Entry flow
```
src/main.tsx
 └─ src/app/App.tsx           → AuthProvider + RouterProvider
     └─ src/app/routes.tsx    → createBrowserRouter, all routes declared here
         └─ MainLayout        → redirects to /login if unauthenticated
             └─ <Outlet/>     → one page component per route
```

### Key modules
- **`src/app/routes.tsx`** — single source of truth for the route map. Every new page must be registered here. Uses **react-router v7** (`react-router`, not `react-router-dom`).
- **`src/app/context/AuthContext.tsx`** — mock auth against `DEMO_USERS` in `mockData.ts`. Shared demo password `pgma2025`. Persists via `localStorage` key `pgma_user`. `useAuth()` throws outside provider.
- **`src/app/data/mockData.ts`** (~1100 lines) — all domain seed data: artisans, entreprises, structures, cotisations, cartes, rattachements, audit logs, users, roles, imports/exports, règles de ventilation, etc. Treat this file as the app's "database".
- **`src/app/types/index.ts`** — every shared business type and enum (`UserRole`, `DossierStatus`, `CotisationStatus`, `VentilationStatus`, `ReversementStatus`, `OrgType` = CNPS/CMU/DGI/FONDS_PREVOYANCE/PGMA, etc.). Types are domain-specific and must stay aligned with mock data.
- **`src/app/components/ui/*`** — shadcn/ui primitives over Radix. `cn()` helper in `ui/utils.ts` (`clsx` + `tailwind-merge`). Do not edit these unless intentionally customizing the design system.
- **`src/app/components/layout/{MainLayout,Sidebar,Topbar}.tsx`** — app chrome. Sidebar navigation sections (`PILOTAGE`, `ENRÔLEMENT`, `GESTION`, `FINANCIER`, `RAPPORTS`) are hardcoded here; keep them in sync with `routes.tsx` when adding pages.

### Styling
- **Tailwind CSS v4** via `@tailwindcss/vite`. No `tailwind.config.*` file — config is inline in `src/styles/tailwind.css`.
- Entry stylesheet is `src/styles/index.css`, which imports `fonts.css`, `tailwind.css`, `theme.css`.
- **Design tokens in `src/styles/theme.css`** — CSS custom properties `--pg-green-*`, `--pg-brown-*`, `--pg-gray-*`, plus semantic `--pg-{danger,warning,info,success}[-light]`. Prefer these tokens over raw hex.
- The layout components (`MainLayout`, `Sidebar`) use **inline styles with hex literals** rather than Tailwind classes — this is an existing pattern, not a mistake. Match the surrounding style when editing those files.

### Vite specifics (see `vite.config.ts`)
- `@` alias → `src/`
- `figma:asset/<filename>` resolves to `src/assets/<filename>` — leftover from Figma Make export; do not break this plugin.
- `assetsInclude` covers `.svg` and `.csv` raw imports only. **Do not add `.css`, `.ts`, `.tsx`** (comment in the file).
- React and Tailwind plugins are both required even if Tailwind looks unused — do not remove.

## Conventions

- **Pages** live in `src/app/pages/` as `<Name>Page.tsx` and are registered in `routes.tsx`.
- **Dynamic routes** use react-router params: `artisans/:id`, `dossiers/:id`, `cotisations/:id`, `structures/:id`, `entreprises/:id`, `admin/utilisateurs/:id`.
- **UI labels, enum display text, error messages**: French. **Identifiers and code**: English.
- When adding a domain concept, update `types/index.ts` first, then extend `mockData.ts`, then build the page — the whole app is type-driven off those two files.
- There is no form library in active use beyond `react-hook-form` being installed — check the nearest page before deciding on a pattern.

## What this project is not

- No API client, no network layer, no env vars — do not introduce one without a real backend requirement.
- No test framework installed — adding tests means first choosing/installing one.
- Not Next.js, not a Vercel deployment target, not using the `src/app` directory as an App Router (it is just a folder name).
