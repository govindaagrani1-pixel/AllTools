# Virexa Project 17 — SEO, Content & Discoverability

## Added
- Dynamic title, description, canonical, Open Graph and Twitter metadata.
- JSON-LD structured data for tool pages and content pages.
- SEO-friendly tool/category metadata generated from the existing catalog.
- Real Blog and Guides index pages with detail routes.
- Internal links between content and the tool library.
- Build-time `sitemap.xml` and `robots.txt` generation for all categories, tools, blog posts and guides.
- `VITE_SITE_URL` environment variable for production URLs.

## Setup
```bash
npm install
npm run dev
```

For production builds, set `VITE_SITE_URL` to the real domain and run:
```bash
npm run build
```
The build script generates `public/sitemap.xml` and `public/robots.txt` automatically.

## New routes
- `/blog`
- `/blog/:slug`
- `/guides`
- `/guides/:slug`
- Existing `/tools/:slug` pages now get dynamic SEO metadata.

## Important
This project improves technical SEO and content architecture. Search ranking and traffic are not guaranteed; useful original content, backlinks, indexing and ongoing optimization are still required.
