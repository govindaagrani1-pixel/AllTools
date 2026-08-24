# Virexa 3.0 — Advanced Utility Upgrade

This backup is based on the newer `virexa_work` build and adds a larger set of browser-side utilities without requiring a paid API.

## Added tools
- Character Counter
- Text Reverser
- Duplicate Line Remover
- Sort Lines
- Find & Replace
- JSON Minifier
- HTML Entity Encoder
- Unicode Converter
- JWT Decoder
- SHA-256 / SHA-512 Hash Generator
- URL Parser
- Random String Generator
- Username Generator
- Color Palette Generator
- Compound Interest Calculator
- Tip Calculator
- Ratio Calculator
- Unix Timestamp Converter

## Product improvements
- Added a Converters category.
- Added Workflows to the signed-in sidebar.
- Added Share / Copy Link actions on tool pages.
- Added related-tools cards to tool pages.
- Advanced utility workspaces use browser-side processing.
- JWT decoding explicitly does not verify signatures.
- Hashing uses the Web Crypto API.

## Build
```bash
npm install
npm run build
```

The generated sitemap now contains 90 URLs in the included build configuration.

No Supabase secret or server-side AI key is required for the new browser-side utilities.
