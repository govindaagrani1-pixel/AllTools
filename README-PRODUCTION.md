# Virexa — Production Release

Virexa is an all-in-one online tools platform.

## Production commands

```bash
npm install
npm run build
npm run preview
```

For Netlify, use `npm run build` with `dist` as the publish directory.

See:
- `docs/DEPLOYMENT.md`
- `docs/LAUNCH_CHECKLIST.md`

## Important

The final deployment still requires your own Netlify/Supabase project credentials and domain. Do not commit secret keys.


## Section 14 final production upgrade
Version 4.3.0 adds route-level code splitting, an error boundary, accessibility focus/skip-link support, manual vendor chunks, and a repeatable `npm run audit` source check.
