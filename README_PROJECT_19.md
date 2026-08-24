# Virexa Project 19 — Analytics, Monetization & Security

This project builds on Project 18 and adds privacy-aware product analytics, modular ad slots, legal pages, Supabase analytics storage, admin telemetry, and Netlify security headers.

## Setup

1. Copy the project into your existing Virexa project.
2. Run `npm install`.
3. Keep your Supabase environment variables.
4. Optionally set `VITE_ADS_ENABLED=true` only after your ad provider and privacy/consent requirements are ready.
5. Run `npm run dev`.
6. In Supabase SQL Editor, run the appended Project 19 section in `supabase/schema.sql`.

## Important

- Analytics is opt-in. Essential-only users do not send analytics events.
- Analytics never blocks or breaks tool processing.
- No ad network is loaded by this ZIP; `AdSlot` is an integration surface only.
- Set `profiles.is_admin = true` manually for a trusted admin account before using admin analytics.
- Never place Supabase service-role keys, ad secrets, payment secrets or private credentials in Vite frontend variables.
- Netlify security headers are configured in `netlify.toml`.

## Production checklist

- Replace the placeholder ad slot with your chosen provider after consent/legal review.
- Verify CSP against any external analytics/ad domains you actually add.
- Configure a proper backend/serverless rate limiter for server-side tools.
- Keep Supabase RLS enabled and review all policies before launch.
- Add real monitoring/error reporting only after its privacy implications are reviewed.
