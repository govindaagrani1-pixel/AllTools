# Virexa Section 14 — Final Production Upgrade

This is the final polish section built on Section 13.

## Changes
- Route-level lazy loading with React Suspense to reduce the initial JavaScript payload.
- Production Error Boundary with a safe recovery screen.
- Keyboard-accessible skip-to-content link and visible focus states.
- Vite manual chunks for React, Supabase, PDF libraries, image metadata and QR generation.
- Added a repeatable `npm run audit` source audit for duplicate tool slugs and broken local imports.
- Added production `VITE_SITE_URL` documentation for canonical URLs, sitemap and robots.txt.
- Preserved existing tools, routes, authentication, workflows, PWA and browser-side processing.

## Verify locally
```powershell
npm install
npm run audit
npm run build
npm run preview
```

## Production environment
Set `VITE_SITE_URL` to the real public HTTPS domain before generating the production build. Do not place Supabase service-role/private keys in frontend environment variables.
