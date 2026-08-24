# Virexa Section 03 — Advanced PDF Batch Splitting

## Added
- PDF Splitter now supports **Split every page into a separate PDF + ZIP**.
- Browser-side ZIP creation with no new runtime dependency.
- Per-page processing progress.
- One-click ZIP download for all generated PDF pages.
- Existing PDF range splitting remains available.
- Removed the dynamic `pdf-lib` import from the PDF Organizer workspace so that module is consistently loaded the same way.

## Notes
- Existing PDF Merger, JPG to PDF, PDF to JPG, Organizer, Rotate, Text Extractor, Info and Optimizer tools were preserved.
- No QR Generator or other existing tools were duplicated.
- The build could not be run in this packaging environment because `node_modules` is intentionally excluded from the ZIP. Run `npm install` and `npm run build` locally.
