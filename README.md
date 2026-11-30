# LUNARA — React Frontend

A mobile-first React + Vite + TypeScript frontend starter for the LUNARA grassroots football platform.

## Why this version uses React + Vite

This project uses ordinary React with Vite. It does **not** use Next.js. Vite provides a straightforward local development server and production build pipeline.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- VS Code (recommended)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Current demo behaviour

The project includes:
- Organizer overview and tournament workspace
- Tournament creation and status changes
- Team registration
- Basic fixture generation for league, knockout, groups, Swiss, manual and festival formats
- Match-day score entry and a local offline queue demonstration
- Public tournament preview and WhatsApp sharing
- Fan predictions and a demo leaderboard
- Sample player records, privacy visibility preview and temporary scout shortlist
- Admin verification review, reports placeholder, audit and privacy readiness views
- Local browser persistence via localStorage
- Responsive mobile-first layout and PWA manifest
- Supabase client placeholder using Vite environment variables

## Important: prototype vs production

This ZIP is a substantial **frontend prototype/starter**, not a production-ready complete platform.

The following still require implementation and testing:
1. Real Supabase schema, migrations, authentication (phone OTP), row-level security and server-side role enforcement.
2. Server-side tournament/fixture engine covering all 13 PRD formats and all Section 6.4 acceptance tests. The included browser fixture utility is a starter implementation, not a certified format engine.
3. Secure idempotent offline score synchronization and conflict resolution.
4. Paystack payment-link creation and verified payment webhooks; never trust a browser-only "paid" flag.
5. Persistent fan identity, phone verification, prediction lock at kickoff, anti-abuse and server-calculated leaderboard.
6. Canonical player identity, consent records, guardian workflows, private-by-default player profiles and database-enforced access rules.
7. Real admin authorization, audit trail, moderation/report handling and account suspension.
8. Production PWA service worker/offline asset caching, SMS provider integration, monitoring, backups and restore testing.
9. Privacy policy, terms, DPIA, ROPA, processor agreements and NDPA 2023 review before real users/minors are onboarded.
10. Automated unit, integration and Playwright end-to-end tests.

The sample data and localStorage are for UI exploration only. They are not a secure database and should not be used for real player, guardian, payment or scouting data.

## Supabase setup

Copy `.env.example` to `.env.local`, then fill in:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Only the public anon key belongs in a browser app. **Never expose a Supabase service-role key or private secrets in `VITE_*` variables.** All sensitive authorization must be enforced by database RLS and trusted server-side functions.

## GitHub

Keep `package-lock.json` after running `npm install`. Do not commit `.env.local`, `node_modules/`, or `dist/`.

## PRD mapping

| PRD surface / requirement | Included in this frontend |
|---|---|
| LUNARA Ops | Overview, tournament creation, team list, match day console, fee status UI |
| LUNARA Pages | Public tournament preview, fixtures/results, WhatsApp share |
| LUNARA Fans | Prediction form and demo leaderboard |
| LUNARA Scouts | Sample auto-generated player record cards, visibility preview |
| Admin | Verification review UI, reports placeholder, audit/privacy readiness |
| Competition formats | Format selector and starter fixture utilities |
| Offline resilience | Local queue demonstration only |
| Security & privacy | UI reminders and visibility concepts; real enforcement is backend work |

The v1.1 PRD's Scout surface is intentionally a profile stub in the initial release: full public search and matching are later-phase capabilities. The older v1.0 player-development PRD contains broader player-led development and scout-discovery features; those should be added as a separate product phase rather than silently overriding the v1.1 tournament-first MVP.
