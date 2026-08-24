# Virexa Advanced — Section 02: Universal Image Batch Processing

This section extends the existing image tools without duplicating existing tools.

## Added / upgraded
- Image Converter now accepts up to 20 images per batch.
- JPG/PNG/WebP exact converters now accept up to 20 source files.
- Image Resizer now accepts up to 20 images per batch.
- Every batch returns individual downloads plus a single browser-generated ZIP.
- Batch result UI shows input/output size and per-file download links.
- Processing remains client-side; files are not uploaded by these tools.
- Fixed the malformed literal `\\n` sequence in `src/styles/global.css` that caused the Vite CSS warning.

## Existing tools preserved
This section does not add duplicate tools such as QR Code Generator. Existing tool slugs are reused and upgraded in place.

## Validation note
The source changes were reviewed locally. A full `npm run build` requires installing project dependencies with `npm ci`; dependency installation was not available in the build environment used for this package.
