# LUNARA implementation roadmap

## P0 — Make the pilot safe and operational
- Confirm the first pilot location, age groups, organizer workflow and safeguarding owner.
- Supabase project, schema, migrations, OTP auth and RLS.
- Organization/organizer accounts and role enforcement.
- Tournament/team/player/match tables and audit records.
- Tournament lifecycle, public read-only pages and organizer permissions.
- Fixture engine unit tests against every Section 6.4 acceptance criterion.
- Score entry, result editing and standings recomputation.
- Privacy policy, terms, DPIA, ROPA and guardian-consent process before live data.

## P1 — Complete operations
- All 13 competition formats and configurable tie-breakers.
- Bulk paste and CSV team/player import.
- Fixtures editing, rescheduling, byes, two-legged ties, penalties and walkovers.
- Player canonical identity across tournaments.
- Event timeline, scorers, assists, cards and top scorer summaries.
- Team payment tracking, Paystack payment links and verified webhook handling.

## P2 — Public pages and fans
- Public tournament and match pages with optimized metadata and share previews.
- Kickoff-locked predictions, duplicate prevention, rate limits and server-scored leaderboard.
- Fan opt-in, data retention and prize eligibility checks.

## P3 — Player record stub
- Generate profiles from canonical player registrations and match events.
- Private-by-default visibility, explicit player/guardian consent and one-tap opt-out.
- No public scouting search in v1.

## P4 — Full scouting
- Verified academy/scout accounts.
- Search/filter, shortlists, controlled contact requests and review workflow.
- Add player development logs and coach-confirmed evidence from the older v1.0 PRD only after pilot validation.

## P5 — Hardening
- Offline sync idempotency and conflict handling.
- PWA service worker and device testing on budget Android phones.
- Vitest and Playwright coverage, Sentry with PII scrubbing, PostHog/Umami.
- Daily backups, restore drills, access audits and incident response.
