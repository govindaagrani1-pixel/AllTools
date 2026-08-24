# Project 20.3 — Image Processing Fix

This release hardens browser File/Blob handling. Tool queue items are normalized before processing, and image engines unwrap File/Blob wrappers before calling `URL.createObjectURL`.

After replacing the old project:

```bash
npm install
npm run dev
```

If an old Vite service worker/cache is present, unregister it in DevTools > Application > Service Workers and hard-refresh once.
