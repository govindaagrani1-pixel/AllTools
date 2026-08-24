# Virexa 2.0 — Value Features

This build adds value on top of the existing tools instead of adding more random converters.

## Included
- Workflows: chain existing tools into a repeatable pipeline.
- Batch processing: run a workflow on multiple images in one session.
- Smart presets: Website Images, Instagram Square, YouTube Thumbnail, E-commerce Product.
- Cloud workflow history: signed-in users can sync saved workflows to Supabase; localStorage fallback works when Supabase is unavailable.
- Temporary share links: signed-in users with the `virexa-shares` storage bucket configured can create 24-hour signed links for processed results.
- Virexa AI Assistant: intentionally disabled. No AI API key is required and no paid AI service is called.

## Supabase setup
Run the added section in `supabase/schema.sql` in the Supabase SQL Editor. It creates the `workflows` table and the private `virexa-shares` storage bucket with owner-only upload/read/delete policies.

## Important
Batch processing is browser-side. The AI Assistant is a UI placeholder only and is not enabled.
