# Virexa Project 18 — PWA + Performance + Mobile

Project 18 adds a dependency-free Progressive Web App layer and production performance foundations.

## Added
- Web App Manifest
- Installable PWA prompt on supported browsers
- Production-only service worker
- Offline app-shell fallback
- Network-first navigation and static asset caching
- Mobile/PWA metadata
- Reduced-motion support
- Mobile top-bar refinements
- Existing Virexa logo/icon assets used for PWA icons

## Run
```bash
npm install
npm run dev
```

## Production
```bash
npm run build
npm run preview
```

The service worker is registered only in production builds. Do not expect PWA caching while using `npm run dev`.

## Test PWA
Build and preview the app, then use a Chromium browser's install option or the `Install Virexa` button when available.
