---
name: project-shiporbit
description: ShipOrbit frontend project — stack, milestone progress, working rules, and key constraints
metadata:
  type: project
---

ShipOrbit is a transparency-first shipping aggregator for Indian D2C sellers. This repo (`shiporbit-web`) is frontend-only; the Spring Boot backend does not exist yet — build MOCK-FIRST.

**Stack:** Next.js 16.2.7 (App Router, Turbopack), React 19.2, TypeScript strict, Tailwind CSS v4 (CSS-first, no tailwind.config.ts — all tokens in `app/globals.css` @theme inline), shadcn/ui (Radix base), lucide-react, react-hook-form + zod, TanStack Query.

**Why Next.js 16 matters:**

- `params` and `searchParams` in layouts/pages are Promises — must `await` them.
- `next lint` command removed — use `eslint` directly (already set in package.json).
- ESLint Flat Config format required.
- Turbopack on by default for both dev and build.

**Milestone progress (branch: m1/init-nextjs):**

- Task 1 DONE: scaffold (commit: `chore: scaffold Next.js 14 + TS + Tailwind`)
- Task 2 DONE: shadcn/ui + lucide + base components
- Task 3 DONE: design tokens + global styles (navy `oklch(0.31 0.06 264)` = primary, blue `oklch(0.55 0.13 256)` = accent; status colors for booked/transit/delivered/rto/cancelled)
- Task 4 DONE: typed API client — `types/index.ts`, `lib/api-client.ts`, `lib/mock-data.ts`, `lib/api/shipping.ts`; mock toggle via `NEXT_PUBLIC_USE_MOCKS=true` in `.env.local`
- Task 5 DONE: RHF + zod + TanStack Query — `lib/providers.tsx` (QueryClientProvider), `lib/validation.ts` (shared zodResolver pattern + AddressSchema + QuoteRequestSchema), `hooks/useQuotes.ts` (useMutation), `hooks/useShipments.ts` (useQuery + useMutation)
- Task 6 NEXT: ESLint/Prettier config + GitHub Actions CI (lint + build on PRs)
- Task 7: Route groups + layouts — (marketing), (auth), (dashboard) each with layout.tsx

**Working rules:**

- One task at a time; stop after each for user review.
- Do NOT auto-commit or push. User commits manually.
- Commit message format follows: `chore:` / `feat:` / `ci:` prefixes.
- All M1 work stays on `m1/init-nextjs`; one PR into main at end of M1.
- After M1: M2 Marketing → M3 Auth → M4 Onboarding → M5 Dashboard Shell → M6 Rate Comparison → M7 Shipments/Tracking → M8 Wallet/Settings.

**Why:** How it builds up to: `lib/api/*` functions → `hooks/use*.ts` (TanStack Query) → page components (RHF + zod for forms). All new data features follow this pattern.
