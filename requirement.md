# ShipOrbit — Frontend Project Context (Claude Code primer)

## What this project is

ShipOrbit is a transparency-first shipping aggregator for Indian D2C e-commerce
sellers (Shiprocket-style). Sellers compare courier rates, book shipments,
generate labels, schedule pickups, and track deliveries across multiple carriers
through one integration. Revenue is per-shipment margin. There's a secondary
end-customer flow planned for later (NOT in this phase).

This repo (shiporbit-web) is the FRONTEND only. The backend (shiporbit-api,
Spring Boot 3 / Java 21) is a separate repo and does NOT exist yet — so we build
MOCK-FIRST.

## Tech stack (important — verify before writing config)

- Next.js 14, App Router, TypeScript (strict)
- Tailwind CSS **v4** — CSS-first config. There is NO tailwind.config.ts.
  All theme tokens live in app/globals.css under @theme inline. Do NOT create
  or reference a tailwind.config.ts. Animations use tw-animate-css (not the old
  tailwindcss-animate).
- shadcn/ui with the **Radix** base, lucide-react icons
- react-hook-form + zod for forms/validation
- TanStack Query for data fetching/caching
- Hosting: Vercel (frontend), Render (backend later)
- Auth later: JWT via httpOnly cookie

## Folder structure to follow

app/
(marketing)/ — public SSG/SSR: landing, how-it-works, pricing, about, contact, waitlist, legal
(auth)/ — login, signup, reset, verify
(dashboard)/ — protected: onboarding, dashboard, ship, shipments, tracking, wallet, settings
components/ {ui/, marketing/, dashboard/, shared/}
lib/ {api-client.ts, mock-data.ts, api/\*.ts, utils.ts}
types/ index.ts
hooks/ {useQuotes.ts, useShipments.ts, ...}

## Progress so far (M1 = "Project Foundation" epic)

- Task 1 DONE: scaffold Next.js 14 + TS + Tailwind v4
- Task 2 DONE: shadcn/ui (Radix base) + lucide-react + base components
- Task 3 READY (apply if not already in repo): design tokens. Files exist:
  app/globals.css (ShipOrbit navy #1A2A4F primary, blue #2E6DB4 accent, plus
  status colors booked/transit/delivered/rto/cancelled, dark mode, OKLCH, @theme
  inline) and app/layout.tsx (fonts: Plus Jakarta Sans body via --font-jakarta,
  Sora headings via --font-sora). These are already verified against a v4 build —
  do not rewrite them for v3.
- Task 4 READY (apply if not already in repo): typed API client. Files exist:
  types/index.ts, lib/api-client.ts, lib/mock-data.ts, lib/api/shipping.ts.
  Mock mode toggled by NEXT_PUBLIC_USE_MOCKS=true in .env.local. Pages call typed
  functions in lib/api/\* which call lib/api-client.ts, which serves mock-data.ts
  when mocks are on, or does real fetch (credentials:'include', central 401
  handling) when off. Keep this pattern for all new data features.

## What to build next — continue M1 IN ORDER, one task at a time

- Task 5: react-hook-form + zod + TanStack Query setup. Add a QueryClientProvider
  (in a client provider wrapped in app/layout.tsx), a shared zod resolver pattern,
  and example hooks (e.g. hooks/useQuotes.ts, hooks/useShipments.ts) that wrap the
  lib/api/\* functions with TanStack Query so loading/error/caching are handled.
- Task 6: ESLint/Prettier config + GitHub Actions CI that runs lint + build on PRs.
- Task 7: route groups + layouts — create (marketing), (auth), (dashboard) groups
  each with its own layout.tsx (marketing nav/footer vs dashboard sidebar shell;
  keep them minimal placeholders for now, real content comes in M2+).

After M1, the order is M2 Marketing Site → M3 Auth → M4 Onboarding → M5 Dashboard
Shell → M6 Rate Comparison/Booking → M7 Shipments/Tracking → M8 Wallet/Settings.

## How I want you to work (please follow strictly)

- Work ONE task at a time. After each task, STOP and let me review.
- Do NOT auto-commit and do NOT push. I will commit myself.
- When a task is done, show me the diff/summary and give me the exact
  conventional-commit message to use (e.g. "chore: rhf + zod + TanStack Query setup").
  Match this commit style:
  Task 1: chore: scaffold Next.js 14 + TS + Tailwind
  Task 2: chore: add shadcn/ui, lucide, base components
  Task 3: feat: design tokens + global styles
  Task 4: feat: typed api client with JWT + refresh
  Task 5: chore: rhf + zod + TanStack Query setup
  Task 6: ci: eslint, prettier, GitHub Actions lint+build
  Task 7: feat: route groups + marketing/auth/dashboard layouts
- All M1 work stays on the current branch (m1/init-nextjs). One PR into main at the
  end of M1 that closes the M1 issues.
- Build MOCK-FIRST. No feature should require the backend to run.
- After each task, ensure `npm run build` passes before telling me it's done.
- Prefer showing diffs over full files. No Lombok-style boilerplate; keep small
  projects simple (no over-engineering).
- TypeScript strict, accessible markup, responsive (mobile-first, test ~360px).

## First action

Confirm task 3 and task 4 files are present and correct in the repo (apply them if
missing), run `npm run build` to confirm a clean baseline, then begin Task 5.
Stop after Task 5 for my review.
